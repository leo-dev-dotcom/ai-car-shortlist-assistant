import { PrismaClient } from '../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { INDIAN_CARS_DATA } from '../src/data/indianCars';

const adapter = new PrismaBetterSqlite3({ url: 'file:dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding Indian market cars into SQLite database...');

  for (const car of INDIAN_CARS_DATA) {
    await prisma.car.upsert({
      where: { id: car.id },
      update: {
        make: car.make,
        model: car.model,
        variant: car.variant,
        price: car.price,
        mileage: car.mileage,
        safetyRating: car.safetyRating,
        fuelType: car.fuelType,
        transmission: car.transmission,
        seatingCapacity: car.seatingCapacity,
        bodyType: car.bodyType,
        featuresJson: JSON.stringify(car.features),
        prosJson: JSON.stringify(car.pros),
        consJson: JSON.stringify(car.cons),
        userReviewSummary: car.userReviewSummary,
        resaleValue: car.resaleValue,
        maintenance: car.maintenance,
        performance: car.performance,
      },
      create: {
        id: car.id,
        make: car.make,
        model: car.model,
        variant: car.variant,
        price: car.price,
        mileage: car.mileage,
        safetyRating: car.safetyRating,
        fuelType: car.fuelType,
        transmission: car.transmission,
        seatingCapacity: car.seatingCapacity,
        bodyType: car.bodyType,
        featuresJson: JSON.stringify(car.features),
        prosJson: JSON.stringify(car.pros),
        consJson: JSON.stringify(car.cons),
        userReviewSummary: car.userReviewSummary,
        resaleValue: car.resaleValue,
        maintenance: car.maintenance,
        performance: car.performance,
      },
    });
  }

  console.log('Seeding completed. 30 cars successfully loaded.');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
