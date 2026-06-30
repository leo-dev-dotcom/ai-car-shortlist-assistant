export interface Car {
  id: string;
  make: string;
  model: string;
  variant: string;
  price: number; // exShowroomPrice in Lakhs INR
  mileage: number; // mileage in kmpl or km/charge
  safetyRating: number; // GNCAP rating (1 to 5 stars)
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'EV' | 'Hybrid';
  transmission: 'Manual' | 'Automatic' | 'Both';
  seatingCapacity: number;
  bodyType: 'Hatchback' | 'Sedan' | 'Compact SUV' | 'Mid SUV' | 'Premium SUV' | 'EV';
  features: string[];
  pros: string[];
  cons: string[];
  userReviewSummary: string;
  resaleValue: 'Excellent' | 'Good' | 'Average';
  maintenance: 'Low' | 'Medium' | 'High';
  performance: 'High' | 'Medium' | 'Eco';
}

export interface UserPreferences {
  budget: number; // Maximum budget in Lakhs INR
  familySize: number; // Seating needs (2, 4, 5, 7)
  monthlyRunning: number; // Monthly running in KM
  usageType: 'City' | 'Highway' | 'Mixed';
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'EV' | 'Any';
  priority: 'Safety' | 'Mileage' | 'Features' | 'Resale Value' | 'Performance' | 'Low Maintenance';
  bodyType?: 'Hatchback' | 'Sedan' | 'SUV' | 'EV' | 'Any';
}

export interface RecommendationResult {
  car: Car;
  matchScore: number; // Score between 0 and 100
  aiExplanation: string; // "Why this car suits you"
  aiPros?: string[];
  aiCons?: string[];
  aiComparison?: string;
}
