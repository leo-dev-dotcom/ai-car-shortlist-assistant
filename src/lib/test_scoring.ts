import { getRecommendations } from './recommendation';
import { getRecommendationExplanations } from './gemini';
import { UserPreferences } from '../types/car';
import { POST } from '../app/api/recommend/route';
import { NextRequest } from 'next/server';

async function runTests() {
  console.log('--- STARTING UNIT TESTS ---');

  // Test Case 1: Core Scoring and Recommendation Engine
  console.log('\n[Test 1] Testing getRecommendations matching logic...');
  const preferences: UserPreferences = {
    budget: 15, // 15 Lakhs INR
    familySize: 5, // 5 Seater SUV/Sedan
    monthlyRunning: 1200, // 1200 km/month
    usageType: 'Mixed',
    fuelType: 'Any',
    priority: 'Safety'
  };

  const results = await getRecommendations(preferences);
  
  if (results.length === 0) {
    console.error('FAIL: getRecommendations returned empty results!');
    process.exit(1);
  }
  
  console.log(`SUCCESS: Found ${results.length} recommendations.`);
  results.forEach((r, i) => {
    console.log(`  ${i + 1}. ${r.car.make} ${r.car.model} (${r.car.variant}) - Match Score: ${r.matchScore}%`);
  });

  // Test Case 2: Explanation Fallback System
  console.log('\n[Test 2] Testing explanation generation with fallback (no API key)...');
  const originalKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = '';

  const cars = results.map(r => r.car);
  const explanations = await getRecommendationExplanations(cars, preferences);

  if (!explanations || explanations.length !== results.length) {
    console.error(`FAIL: Expected ${results.length} explanations, but got ${explanations?.length}`);
    process.exit(1);
  }

  console.log('SUCCESS: Generated fallback explanations successfully.');
  explanations.forEach((exp, i) => {
    console.log(`  Explanation for ${cars[i].make} ${cars[i].model}:`);
    console.log(`    "${exp.whySuits}"`);
  });

  // Restore API key
  process.env.GEMINI_API_KEY = originalKey;

  // Test Case 3: Natural Language Parsing Integration
  console.log('\n[Test 3] Testing Natural Language Query Parsing endpoint (live or fallback)...');
  const mockReqBody = {
    query: 'I need a safe family SUV under 15 Lakhs, mostly city driving, doing around 50km daily'
  };
  
  // Construct a standard NextRequest
  const req = new NextRequest('http://localhost:3000/api/recommend', {
    method: 'POST',
    body: JSON.stringify(mockReqBody)
  });

  const response = await POST(req);
  const data = await response.json();

  if (response.status !== 200) {
    console.error('FAIL: API route returned status code ' + response.status, data);
    process.exit(1);
  }

  console.log('SUCCESS: API route executed successfully.');
  console.log('Parsed Preferences:', data.preferencesParsed);
  console.log('Returned Recommendations count:', data.recommendations?.length);
  if (data.recommendations && data.recommendations.length > 0) {
    console.log('Top Recommendation:', data.recommendations[0].car.make, data.recommendations[0].car.model, `(${data.recommendations[0].matchScore}% match)`);
  }

  console.log('\n--- ALL UNIT TESTS COMPLETED SUCCESSFULLY ---');
}

runTests().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
