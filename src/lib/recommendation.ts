import { RecommendationResult, UserPreferences } from '../types/car';
import { prisma, dbCarToCar } from './prisma';

export async function getRecommendations(
  preferences: UserPreferences
): Promise<RecommendationResult[]> {
  // Load cars from SQLite database via Prisma
  const dbCars = await prisma.car.findMany();
  const carsData = dbCars.map(dbCarToCar);

  // 1. Filter cars
  let filteredCars = carsData.filter((car) => {
    // Budget filter: car ex-showroom price must be within budget
    if (car.price > preferences.budget) {
      return false;
    }

    // Family size filter: car seating capacity must accommodate family
    if (car.seatingCapacity < preferences.familySize) {
      return false;
    }

    // Fuel type preference filter
    if (preferences.fuelType !== 'Any') {
      if (preferences.fuelType === 'EV') {
        if (car.fuelType !== 'EV') return false;
      } else if (preferences.fuelType === 'CNG') {
        if (car.fuelType !== 'CNG') return false;
      } else if (preferences.fuelType === 'Petrol') {
        // Petrol preference accepts Petrol and Hybrid
        if (car.fuelType !== 'Petrol' && car.fuelType !== 'Hybrid')
          return false;
      } else if (preferences.fuelType === 'Diesel') {
        if (car.fuelType !== 'Diesel') return false;
      }
    }

    return true;
  });

  // If no cars match, try relaxing the budget filter by 15%
  if (filteredCars.length === 0) {
    filteredCars = carsData.filter((car) => {
      if (car.price > preferences.budget * 1.15) return false;
      if (car.seatingCapacity < preferences.familySize) return false;
      return true; // Ignore fuel type filter when relaxing to ensure we return options
    });
  }

  // If still nothing matches, relax budget by 30% and just match seating capacity
  if (filteredCars.length === 0) {
    filteredCars = carsData.filter((car) => {
      if (car.price > preferences.budget * 1.3) return false;
      return car.seatingCapacity >= preferences.familySize;
    });
  }

  // Fallback: take all cars that fit the family seating capacity
  if (filteredCars.length === 0) {
    filteredCars = carsData.filter(
      (car) => car.seatingCapacity >= preferences.familySize
    );
  }

  // 2. Score each car
  const results: RecommendationResult[] = filteredCars.map((car) => {
    // A. Price Score: Lower price relative to budget gets a higher score
    let budgetScore = 100;
    if (car.price <= preferences.budget) {
      // If within budget, score ranges from 80 (exactly on budget) to 100 (half price or lower)
      const ratio = car.price / preferences.budget;
      budgetScore = Math.max(80, 100 - ratio * 20);
    } else {
      // Over budget: degrade score down to 0
      const excess = car.price - preferences.budget;
      const budgetMargin = preferences.budget * 0.3; // 30% buffer
      budgetScore = Math.max(0, 80 - (excess / budgetMargin) * 80);
    }

    // B. Safety Score: GNCAP Rating (1-5 Stars)
    const safetyScore = (car.safetyRating / 5) * 100;

    // C. Mileage Score: Normalized based on fuel class limits
    let mileageScore = 50;
    if (car.fuelType === 'EV') {
      // Max range is 585 km (Curvv EV)
      mileageScore = (car.mileage / 585) * 100;
    } else if (car.fuelType === 'CNG') {
      // Max CNG mileage is 34.05 km/kg (WagonR)
      mileageScore = (car.mileage / 34.05) * 100;
    } else {
      // Petrol, Diesel, Hybrid. Max hybrid mileage is 27.97 kmpl (Grand Vitara)
      mileageScore = (car.mileage / 27.97) * 100;
    }

    // D. Family Seating Suitability
    let familySuitability = 50;
    const size = preferences.familySize;
    if (size <= 2) {
      if (car.bodyType === 'Hatchback' || car.bodyType === 'EV')
        familySuitability = 100;
      else if (car.bodyType === 'Sedan' || car.bodyType === 'Compact SUV')
        familySuitability = 90;
      else if (car.bodyType === 'Mid SUV') familySuitability = 75;
      else familySuitability = 50; // Premium SUV too bulky for just 2 people
    } else if (size <= 4) {
      if (
        car.bodyType === 'Sedan' ||
        car.bodyType === 'Compact SUV' ||
        car.bodyType === 'Mid SUV'
      )
        familySuitability = 100;
      else if (car.bodyType === 'Hatchback' || car.bodyType === 'EV')
        familySuitability = 85;
      else familySuitability = 75; // Premium SUV
    } else if (size === 5) {
      if (
        car.bodyType === 'Mid SUV' ||
        car.bodyType === 'Premium SUV' ||
        car.bodyType === 'Sedan'
      )
        familySuitability = 100;
      else if (car.bodyType === 'Compact SUV')
        familySuitability = 80; // tight rear seat for 3 adults
      else familySuitability = 50; // Hatchback/EV too small for 5 full time
    } else {
      // 6 or 7+ members
      if (car.seatingCapacity >= 7) {
        familySuitability = 100;
      } else {
        familySuitability = 20; // Cannot fit them comfortably
      }
    }

    // E. Monthly Running & Fuel Suitability
    let runningCostScore = 50;
    const run = preferences.monthlyRunning;
    if (run >= 1500) {
      // High running: highly recommend EV, CNG, and Hybrid
      if (
        car.fuelType === 'EV' ||
        car.fuelType === 'CNG' ||
        car.fuelType === 'Hybrid'
      )
        runningCostScore = 100;
      else if (car.fuelType === 'Diesel') runningCostScore = 80;
      else runningCostScore = 40; // Petrol fuel bill will be very high
    } else if (run >= 800) {
      // Mixed running: Hybrid, Petrol, Diesel are all good.
      if (car.fuelType === 'Hybrid' || car.fuelType === 'Petrol')
        runningCostScore = 100;
      else if (car.fuelType === 'CNG' || car.fuelType === 'Diesel')
        runningCostScore = 85;
      else runningCostScore = 75; // EV is good but higher upfront cost
    } else {
      // Low running (< 800 km/month): Petrol is best due to low acquisition cost
      if (car.fuelType === 'Petrol') runningCostScore = 100;
      else if (car.fuelType === 'Hybrid' || car.fuelType === 'CNG')
        runningCostScore = 70; // premium price not justified
      else runningCostScore = 45; // EV and Diesel have high initial premium, hard to break even
    }

    // F. Driving Usage Profile & Transmission
    let usageScore = 70;
    if (preferences.usageType === 'City') {
      // City driving loves Automatic/Both and small sizes
      const autoScore =
        car.transmission === 'Automatic' || car.transmission === 'Both'
          ? 100
          : 50;
      const sizeScore =
        car.bodyType === 'Hatchback' ||
        car.bodyType === 'Compact SUV' ||
        car.bodyType === 'EV'
          ? 100
          : 70;
      usageScore = (autoScore + sizeScore) / 2;
    } else if (preferences.usageType === 'Highway') {
      // Highway driving loves safety, high stability (Sedan/Premium SUV), and Performance
      const safetyBonus = car.safetyRating >= 4 ? 100 : 50;
      const bodyBonus =
        car.bodyType === 'Sedan' ||
        car.bodyType === 'Premium SUV' ||
        car.bodyType === 'Mid SUV'
          ? 100
          : 70;
      const perfBonus = car.performance === 'High' ? 100 : 70;
      usageScore = safetyBonus * 0.4 + bodyBonus * 0.3 + perfBonus * 0.3;
    } else {
      // Mixed driving
      usageScore = 85;
    }

    // G. Priority Parameters
    const featuresScore = Math.min(100, (car.features.length / 5) * 100);

    let resaleScore = 50;
    if (car.resaleValue === 'Excellent') resaleScore = 100;
    else if (car.resaleValue === 'Good') resaleScore = 75;

    let performanceScore = 50;
    if (car.performance === 'High') performanceScore = 100;
    else if (car.performance === 'Medium') performanceScore = 70;

    let maintenanceScore = 50;
    if (car.maintenance === 'Low') maintenanceScore = 100;
    else if (car.maintenance === 'Medium') maintenanceScore = 70;

    // Calculate final weighted score based on selected priority
    let finalScore = 0;
    const p = preferences.priority;

    if (p === 'Safety') {
      finalScore =
        safetyScore * 0.4 +
        budgetScore * 0.15 +
        mileageScore * 0.1 +
        familySuitability * 0.1 +
        runningCostScore * 0.1 +
        usageScore * 0.15;
    } else if (p === 'Mileage') {
      finalScore =
        mileageScore * 0.4 +
        budgetScore * 0.15 +
        safetyScore * 0.1 +
        familySuitability * 0.1 +
        runningCostScore * 0.15 +
        usageScore * 0.1;
    } else if (p === 'Features') {
      finalScore =
        featuresScore * 0.4 +
        budgetScore * 0.15 +
        safetyScore * 0.1 +
        mileageScore * 0.1 +
        familySuitability * 0.1 +
        usageScore * 0.15;
    } else if (p === 'Resale Value') {
      finalScore =
        resaleScore * 0.4 +
        budgetScore * 0.15 +
        safetyScore * 0.1 +
        mileageScore * 0.1 +
        familySuitability * 0.1 +
        runningCostScore * 0.15;
    } else if (p === 'Performance') {
      finalScore =
        performanceScore * 0.4 +
        budgetScore * 0.15 +
        safetyScore * 0.1 +
        mileageScore * 0.1 +
        familySuitability * 0.1 +
        usageScore * 0.15;
    } else if (p === 'Low Maintenance') {
      finalScore =
        maintenanceScore * 0.4 +
        budgetScore * 0.15 +
        safetyScore * 0.1 +
        mileageScore * 0.1 +
        familySuitability * 0.1 +
        runningCostScore * 0.15;
    } else {
      // Balanced fallback
      finalScore =
        budgetScore * 0.2 +
        safetyScore * 0.2 +
        mileageScore * 0.2 +
        familySuitability * 0.15 +
        runningCostScore * 0.1 +
        usageScore * 0.15;
    }

    const matchScore = Math.max(1, Math.min(100, Math.round(finalScore)));

    return {
      car,
      matchScore,
      aiExplanation: '', // Will be filled in API route
    };
  });

  // Sort by match score descending and return top 3 recommendations
  return results.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
}
