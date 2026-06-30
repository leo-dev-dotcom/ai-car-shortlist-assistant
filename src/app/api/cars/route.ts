import { NextResponse } from 'next/server';
import { prisma, dbCarToCar } from '../../../lib/prisma';

export async function GET() {
  try {
    const dbCars = await prisma.car.findMany();
    const cars = dbCars.map(dbCarToCar);
    return NextResponse.json({ cars });
  } catch (err: any) {
    console.error('Error fetching cars list:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to retrieve cars list from database.' },
      { status: 500 }
    );
  }
}
