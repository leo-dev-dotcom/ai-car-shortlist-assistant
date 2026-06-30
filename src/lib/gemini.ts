import { GoogleGenerativeAI } from '@google/generative-ai';
import { Car, UserPreferences, RecommendationResult } from '../types/car';

interface AIDetails {
  whySuits: string;
  pros: string[];
  cons: string[];
  comparison: string;
}

function generateFallbackExplanations(cars: Car[], preferences: UserPreferences): AIDetails[] {
  return cars.map(car => {
    const makeModel = `${car.make} ${car.model}`;
    const formattedPrice = car.price.toFixed(1);
    
    let priorityPhrase = '';
    switch (preferences.priority) {
      case 'Safety':
        priorityPhrase = `With its top-tier ${car.safetyRating}-star GNCAP safety rating and robust build, it gives you and your family the solid protection you prioritize.`;
        break;
      case 'Mileage':
        priorityPhrase = `Its stellar fuel economy of ${car.mileage} ${car.fuelType === 'EV' ? 'km range' : car.fuelType === 'CNG' ? 'km/kg' : 'kmpl'} directly answers your need for high mileage.`;
        break;
      case 'Low Maintenance':
        priorityPhrase = `Being rated as a ${car.maintenance === 'Low' ? 'very low' : 'manageable'} maintenance vehicle, it will keep your long-term ownership costs highly economical.`;
        break;
      case 'Features':
        priorityPhrase = `It comes loaded with premium features like ${car.features.slice(0, 3).join(', ')}, delivering the high-tech, modern cabin experience you want.`;
        break;
      case 'Performance':
        priorityPhrase = `Its ${car.performance}-grade power delivery and engine response make it a thrilling, confident highway machine.`;
        break;
      case 'Resale Value':
        priorityPhrase = `Backed by ${car.resaleValue === 'Excellent' ? 'outstanding' : 'strong'} resale value, it is a highly secure financial investment for the future.`;
        break;
      default:
        priorityPhrase = `It offers a highly practical mix of features, safety, and reliability for the Indian market.`;
    }

    let runningPhrase = '';
    if (preferences.monthlyRunning >= 1500) {
      runningPhrase = `For your high monthly running of ${preferences.monthlyRunning} km, its ${car.fuelType} fuel option is extremely pocket-friendly and helps save thousands in monthly running bills.`;
    } else {
      runningPhrase = `With a moderate run of ${preferences.monthlyRunning} km, the ${car.fuelType} drivetrain matches your commute style beautifully.`;
    }

    let transmissionPhrase = '';
    if (preferences.usageType === 'City') {
      transmissionPhrase = `In heavy bumper-to-bumper city traffic, the ${car.transmission === 'Both' ? 'available automatic' : car.transmission.toLowerCase()} transmission makes crawling stress-free.`;
    } else if (preferences.usageType === 'Highway') {
      transmissionPhrase = `For long highway cruises, its strong chassis stability ensures a safe, vibration-free high-speed journey.`;
    } else {
      transmissionPhrase = `It serves as a versatile all-rounder, managing city crawls and highway weekend getaways with equal poise.`;
    }

    const whySuits = `${makeModel} (${car.variant}) is recommended for you because it fits under your budget of ${preferences.budget} Lakhs. ${priorityPhrase} ${runningPhrase} ${transmissionPhrase}`;

    // fallback pros and cons
    const pros = [...car.pros];
    const cons = [...car.cons];
    
    // segment comparison
    let comparison = '';
    if (car.fuelType === 'EV') {
      comparison = `Compared to other petrol/diesel options in your shortlist, this EV offers the lowest running cost per km, though public charging requires mapping.`;
    } else if (car.fuelType === 'CNG') {
      comparison = `Compared to pure petrol rivals, this CNG variant saves up to 50% in fuel costs, but has slightly less top-end highway grunt.`;
    } else if (car.fuelType === 'Hybrid') {
      comparison = `Compared to conventional SUVs, its strong-hybrid setup offers diesel-like mileage without diesel emission rules.`;
    } else {
      comparison = `Compared to its direct competitors, it stands out for its well-rounded package of ${car.resaleValue === 'Excellent' ? 'high resale value' : 'driving refinement'} and cabin space.`;
    }

    return {
      whySuits,
      pros,
      cons,
      comparison
    };
  });
}

export async function getRecommendationExplanations(
  cars: Car[],
  preferences: UserPreferences
): Promise<AIDetails[]> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    console.log('Gemini API key is not configured. Using high-quality rule-based fallback explanations.');
    return generateFallbackExplanations(cars, preferences);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    // Use gemini-2.5-flash for rapid, cost-effective structured response
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `
You are an expert Indian automobile consultant. 
Analyze the following buyer profile and recommend why these selected cars suit them.

Buyer Profile:
- Budget: ${preferences.budget} Lakhs INR ex-showroom
- Family Size: ${preferences.familySize} members
- Monthly Running: ${preferences.monthlyRunning} km
- Driving Usage: ${preferences.usageType} roads
- Fuel Preference: ${preferences.fuelType}
- Top Priority: ${preferences.priority}

Recommended Cars:
1. ${cars[0].make} ${cars[0].model} ${cars[0].variant} (Price: ${cars[0].price} Lakhs, Mileage: ${cars[0].mileage} ${cars[0].fuelType === 'EV' ? 'km range' : 'kmpl'}, Safety: ${cars[0].safetyRating}/5 GNCAP Stars, Fuel: ${cars[0].fuelType}, Transmission: ${cars[0].transmission}, Resale: ${cars[0].resaleValue}, Maintenance: ${cars[0].maintenance}, Performance: ${cars[0].performance})
2. ${cars[1].make} ${cars[1].model} ${cars[1].variant} (Price: ${cars[1].price} Lakhs, Mileage: ${cars[1].mileage} ${cars[1].fuelType === 'EV' ? 'km range' : 'kmpl'}, Safety: ${cars[1].safetyRating}/5 GNCAP Stars, Fuel: ${cars[1].fuelType}, Transmission: ${cars[1].transmission}, Resale: ${cars[1].resaleValue}, Maintenance: ${cars[1].maintenance}, Performance: ${cars[1].performance})
3. ${cars[2].make} ${cars[2].model} ${cars[2].variant} (Price: ${cars[2].price} Lakhs, Mileage: ${cars[2].mileage} ${cars[2].fuelType === 'EV' ? 'km range' : 'kmpl'}, Safety: ${cars[2].safetyRating}/5 GNCAP Stars, Fuel: ${cars[2].fuelType}, Transmission: ${cars[2].transmission}, Resale: ${cars[2].resaleValue}, Maintenance: ${cars[2].maintenance}, Performance: ${cars[2].performance})

Provide recommendations in simple, friendly Indian consumer language. Talk about maintenance, mileage, safety, resale value, and ownership experience in the local Indian context.

You MUST return the result as a raw JSON array of 3 objects in the exact order of the cars listed, matching this typescript structure:
[
  {
    "whySuits": "A 2-3 sentence explanation addressing the buyer directly in warm Indian vocabulary (e.g., using terms like 'potholes', 'family trips', 'fuel bills', 'peace of mind'). Explain why it matches their priority of ${preferences.priority} and daily run of ${preferences.monthlyRunning} km.",
    "pros": ["Pro 1 custom to user", "Pro 2 custom to user"],
    "cons": ["Con 1 custom to user", "Con 2 custom to user"],
    "comparison": "A 1-sentence segment comparison relative to the other two options."
  },
  ...
]

Do not return any markdown code blocks or wrapping. Return ONLY the raw valid JSON array string containing the 3 objects.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    
    let cleanText = text;
    if (cleanText.startsWith('```')) {
      cleanText = cleanText.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
    }

    const parsed = JSON.parse(cleanText);
    if (
      Array.isArray(parsed) && 
      parsed.length === 3 && 
      parsed.every(item => typeof item.whySuits === 'string' && Array.isArray(item.pros) && Array.isArray(item.cons) && typeof item.comparison === 'string')
    ) {
      return parsed;
    }
    
    throw new Error('Gemini response did not match the expected structure.');
  } catch (error) {
    console.error('Failed to get structured explanations from Gemini API:', error);
    console.log('Falling back to rule-based explanation generator.');
    return generateFallbackExplanations(cars, preferences);
  }
}

export async function answerFollowUp(
  question: string,
  cars: Car[]
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    return "I'd love to help you compare these options, but the Gemini API Key is not configured. Please add the key to your `.env.local` file to start chatting with your AI consultant!";
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const carsList = cars.map((c, i) => `${i + 1}. ${c.make} ${c.model} ${c.variant} (Price: ${c.price} Lakhs ex-showroom, Fuel: ${c.fuelType}, Mileage: ${c.mileage} ${c.fuelType === 'EV' ? 'km range' : 'kmpl'}, Safety: ${c.safetyRating} GNCAP stars, Pros: ${c.pros.join(', ')}, Cons: ${c.cons.join(', ')})`).join('\n');

    const prompt = `
You are an expert, friendly Indian car shopping consultant.
The user is asking a follow-up question about these recommended cars:
${carsList}

User's Question: "${question}"

Provide a helpful, direct, and conversational answer specifically focusing on these three cars. Answer in 2-3 sentences (maximum 80 words). Use simple terminology in the local Indian market context (e.g. mentions of road conditions, mileage, maintenance, resale value).

Do not add generic preamble or greetings like "Sure!" or "Here is the answer". Start directly with the consulting advice.
`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error: any) {
    console.error('Failed to get chat answer from Gemini:', error);
    return "I'm sorry, I encountered an error while processing your request. Please try again or check your Gemini API key.";
  }
}

