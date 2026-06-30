import { NextRequest, NextResponse } from 'next/server';
import { UserPreferences, Car } from '../../../types/car';
import { getRecommendations } from '../../../lib/recommendation';
import { getRecommendationExplanations } from '../../../lib/gemini';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Regex-based fallback parser for natural language
function parseQueryRegex(query: string): UserPreferences {
  const q = query.toLowerCase();
  let budget = 15; // default 15 Lakh
  let familySize = 5; // default 5 seats
  let monthlyRunning = 1200; // default 1200 km
  let usageType: UserPreferences['usageType'] = 'Mixed';
  let fuelType: UserPreferences['fuelType'] = 'Any';
  let priority: UserPreferences['priority'] = 'Safety';
  let bodyType: UserPreferences['bodyType'] = 'Any';

  // 1. Parse budget: e.g. "under 15 lakh", "below 10 l", "up to 20 lakhs"
  const budgetRegex = /(?:under|below|within|upto|up to|around|budget of)?\s*(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|l|lakh\s*rs|rs\s*lakh)/i;
  const budgetMatch = q.match(budgetRegex);
  if (budgetMatch) {
    budget = parseFloat(budgetMatch[1]);
  } else {
    // Check for general numbers like "under 20"
    const underNumRegex = /(?:under|below|within|upto|up to)\s*(\d+)/i;
    const underNumMatch = q.match(underNumRegex);
    if (underNumMatch) {
      const val = parseInt(underNumMatch[1]);
      if (val >= 4 && val <= 40) budget = val; // sensible range in Lakhs
    }
  }

  // 2. Parse family size: e.g. "family of 7", "7 seater", "couple"
  if (q.includes('family') || q.includes('parents') || q.includes('kids')) {
    familySize = 5;
  }
  if (
    q.includes('7 seater') || 
    q.includes('7 seat') || 
    q.includes('7-seater') || 
    q.includes('large family') || 
    q.includes('6 seater') || 
    q.includes('8 seater') ||
    q.includes('7 members') ||
    q.includes('joint family')
  ) {
    familySize = 7;
  } else if (
    q.includes('small family') || 
    q.includes('4 seat') || 
    q.includes('4 seater') || 
    q.includes('4-seater') || 
    q.includes('couple') || 
    q.includes('2 seat') ||
    q.includes('solo')
  ) {
    familySize = 4;
  }

  // 3. Parse daily or monthly running: e.g. "80 km daily", "1500 km per month"
  const dailyMatch = q.match(/(\d+)\s*(?:km|kms)?\s*(?:daily|a day|per day|day)/i) || 
                     q.match(/(?:daily|everyday|every day)\s*(\d+)\s*(?:km|kms)?/i);
  if (dailyMatch) {
    const dailyKm = parseFloat(dailyMatch[1]);
    monthlyRunning = Math.round(dailyKm * 30);
  } else {
    const monthlyMatch = q.match(/(\d+)\s*(?:km|kms)?\s*(?:monthly|a month|per month|month)/i) ||
                         q.match(/(?:monthly|every month)\s*(\d+)\s*(?:km|kms)?/i);
    if (monthlyMatch) {
      monthlyRunning = parseFloat(monthlyMatch[1]);
    }
  }

  // 4. Parse usage: e.g. "highway trips", "city commute"
  if (q.includes('highway') || q.includes('highways') || q.includes('long trip') || q.includes('long drives') || q.includes('road trip')) {
    usageType = 'Highway';
  } else if (q.includes('city') || q.includes('traffic') || q.includes('commute') || q.includes('office') || q.includes('town')) {
    usageType = 'City';
  }

  // 5. Parse fuel preference: e.g. "cng", "electric", "diesel"
  if (q.includes('cng')) {
    fuelType = 'CNG';
  } else if (q.includes('electric') || q.includes('ev') || q.includes('battery') || q.includes('charging')) {
    fuelType = 'EV';
  } else if (q.includes('diesel')) {
    fuelType = 'Diesel';
  } else if (q.includes('petrol')) {
    fuelType = 'Petrol';
  }

  // 6. Parse priority: e.g. "safe", "mileage", "features", "low maintenance", "resale"
  if (q.includes('safe') || q.includes('safety') || q.includes('crash') || q.includes('build quality') || q.includes('build')) {
    priority = 'Safety';
  } else if (q.includes('mileage') || q.includes('average') || q.includes('fuel economy') || q.includes('fuel efficient') || q.includes('efficient')) {
    priority = 'Mileage';
  } else if (q.includes('feature') || q.includes('features') || q.includes('sunroof') || q.includes('ventilated') || q.includes('tech') || q.includes('gadgets')) {
    priority = 'Features';
  } else if (q.includes('maintenance') || q.includes('service') || q.includes('low cost') || q.includes('pocket friendly') || q.includes('cheap service') || q.includes('reliable')) {
    priority = 'Low Maintenance';
  } else if (q.includes('power') || q.includes('performance') || q.includes('fast') || q.includes('speed') || q.includes('fun to drive') || q.includes('turbo') || q.includes('handling')) {
    priority = 'Performance';
  } else if (q.includes('resale') || q.includes('value') || q.includes('depreciation') || q.includes('sell')) {
    priority = 'Resale Value';
  }

  // 7. Parse body type: e.g. "suv", "sedan", "hatchback"
  if (q.includes('suv') || q.includes('suvs') || q.includes('crossover')) {
    bodyType = 'SUV';
  } else if (q.includes('sedan') || q.includes('sedans')) {
    bodyType = 'Sedan';
  } else if (q.includes('hatchback') || q.includes('hatch') || q.includes('hatchbacks')) {
    bodyType = 'Hatchback';
  }

  return { budget, familySize, monthlyRunning, usageType, fuelType, priority, bodyType };
}

// Ask Gemini to extract preferences from natural query
async function parseQueryGemini(query: string, apiKey: string): Promise<UserPreferences> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `
You are an expert NLP parser for an Indian car recommendation application.
Your job is to parse this natural language search query into a valid JSON object matching this TypeScript interface:

interface UserPreferences {
  budget: number; // Maximum budget in Lakhs INR ex-showroom. DEFAULT is 15 if not specified. Convert crore to Lakhs (e.g. 1 crore = 100).
  familySize: number; // Seating needs (2, 4, 5, 7). DEFAULT is 5.
  monthlyRunning: number; // Monthly running in KM. DEFAULT is 1200. Convert daily run to monthly by multiplying by 30 (e.g. "80 km daily" -> 2400).
  usageType: 'City' | 'Highway' | 'Mixed'; // DEFAULT is 'Mixed'.
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'EV' | 'Any'; // DEFAULT is 'Any'.
  priority: 'Safety' | 'Mileage' | 'Features' | 'Resale Value' | 'Performance' | 'Low Maintenance'; // DEFAULT is 'Safety'.
  bodyType: 'Hatchback' | 'Sedan' | 'SUV' | 'EV' | 'Any'; // DEFAULT is 'Any'. If they mention "SUV" or "crossover", use "SUV".
}

Search query: "${query}"

Return ONLY a raw valid JSON object. Do not include markdown code block syntax (do not wrap in \`\`\`json or \`\`\`), do not write comments or greetings. Return ONLY the JSON object.
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  
  let cleanText = text;
  if (cleanText.startsWith('```')) {
    cleanText = cleanText.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
  }

  const parsed = JSON.parse(cleanText);
  
  // Clean / sanitize the output to make sure it matches preferences fields
  const budget = typeof parsed.budget === 'number' && parsed.budget > 0 ? parsed.budget : 15;
  const familySize = [2, 4, 5, 7].includes(parsed.familySize) ? parsed.familySize : 5;
  const monthlyRunning = typeof parsed.monthlyRunning === 'number' && parsed.monthlyRunning > 0 ? parsed.monthlyRunning : 1200;
  const usageType = ['City', 'Highway', 'Mixed'].includes(parsed.usageType) ? parsed.usageType : 'Mixed';
  const fuelType = ['Petrol', 'Diesel', 'CNG', 'EV', 'Any'].includes(parsed.fuelType) ? parsed.fuelType : 'Any';
  const priority = ['Safety', 'Mileage', 'Features', 'Resale Value', 'Performance', 'Low Maintenance'].includes(parsed.priority) ? parsed.priority : 'Safety';
  const bodyType = ['Hatchback', 'Sedan', 'SUV', 'EV', 'Any'].includes(parsed.bodyType) ? parsed.bodyType : 'Any';

  return { budget, familySize, monthlyRunning, usageType, fuelType, priority, bodyType };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query } = body;
    const apiKey = process.env.GEMINI_API_KEY;

    let preferences: UserPreferences;

    if (query && typeof query === 'string' && query.trim() !== '') {
      // Natural Language Parse Path
      console.log(`Parsing natural language query: "${query}"`);
      if (apiKey && apiKey.trim() !== '') {
        try {
          preferences = await parseQueryGemini(query, apiKey);
          console.log('Gemini successfully parsed query into preferences:', preferences);
        } catch (err) {
          console.error('Gemini query parse failed, falling back to local regex parser:', err);
          preferences = parseQueryRegex(query);
        }
      } else {
        preferences = parseQueryRegex(query);
      }
    } else {
      // Regular preferences payload path
      const { budget, familySize, monthlyRunning, usageType, fuelType, priority, bodyType = 'Any' } = body;

      // Validate inputs
      if (
        budget === undefined ||
        familySize === undefined ||
        monthlyRunning === undefined ||
        !usageType ||
        !fuelType ||
        !priority
      ) {
        return NextResponse.json(
          { error: 'Missing required preference fields.' },
          { status: 400 }
        );
      }

      preferences = { budget, familySize, monthlyRunning, usageType, fuelType, priority, bodyType };
    }

    // 1. Get filtered and scored recommendations (top 3)
    const recommendations = await getRecommendations(preferences);

    if (recommendations.length === 0) {
      return NextResponse.json({ recommendations: [], preferencesParsed: preferences });
    }

    // 2. Generate explanations using Gemini (or fallback templates)
    const cars = recommendations.map((rec) => rec.car);
    const explanations = await getRecommendationExplanations(cars, preferences);

    // 3. Attach explanations and return results
    const results = recommendations.map((rec, index) => {
      const details = explanations[index] || {
        whySuits: 'Recommended match based on your driving profile and preferences.',
        pros: rec.car.pros,
        cons: rec.car.cons,
        comparison: 'A solid segment choice.'
      };

      return {
        ...rec,
        aiExplanation: details.whySuits,
        aiPros: details.pros,
        aiCons: details.cons,
        aiComparison: details.comparison
      };
    });

    return NextResponse.json({ recommendations: results, preferencesParsed: preferences });
  } catch (error: any) {
    console.error('Error in API /api/recommend:', error);
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred while processing recommendations.' },
      { status: 500 }
    );
  }
}
