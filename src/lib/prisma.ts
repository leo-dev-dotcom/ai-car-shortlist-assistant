import { PrismaClient } from '../../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { Car } from '../types/car';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  (() => {
    const adapter = new PrismaBetterSqlite3({ url: 'file:dev.db' });
    return new PrismaClient({ adapter, log: ['error'] });
  })();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Map DB row back to frontend Car type parsing JSON arrays
export function dbCarToCar(dbCar: any): Car {
  return {
    id: dbCar.id,
    make: dbCar.make,
    model: dbCar.model,
    variant: dbCar.variant,
    price: dbCar.price,
    mileage: dbCar.mileage,
    safetyRating: dbCar.safetyRating,
    fuelType: dbCar.fuelType as any,
    transmission: dbCar.transmission as any,
    seatingCapacity: dbCar.seatingCapacity,
    bodyType: dbCar.bodyType as any,
    features: JSON.parse(dbCar.featuresJson || '[]'),
    pros: JSON.parse(dbCar.prosJson || '[]'),
    cons: JSON.parse(dbCar.consJson || '[]'),
    userReviewSummary: dbCar.userReviewSummary,
    resaleValue: dbCar.resaleValue as any,
    maintenance: dbCar.maintenance as any,
    performance: dbCar.performance as any,
  };
}
