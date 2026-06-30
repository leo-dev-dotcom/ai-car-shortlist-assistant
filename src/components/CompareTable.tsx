'use client';

import React from 'react';
import { Car } from '../types/car';
import { Shield, Gauge, Settings, Users, Heart, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface CompareTableProps {
  cars: Car[];
  onRemoveCar: (car: Car) => void;
}

export default function CompareTable({ cars, onRemoveCar }: CompareTableProps) {
  if (cars.length === 0) {
    return (
      <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-slate-300" />
        </div>
        <h3 className="text-lg font-bold text-[#173559] mb-1">No cars selected for comparison</h3>
        <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
          Add at least two cars to your shortlist to view a detailed side-by-side comparison of specifications, features, and user sentiment.
        </p>
        <Link 
          href="/"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-[#F75D34] hover:bg-[#e04f29] text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg"
        >
          Back to Assistant
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse table-fixed">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="w-1/4 p-4 text-left text-xs font-bold text-[#173559] uppercase tracking-wider bg-slate-50/50 sticky left-0 z-10">
                Specifications
              </th>
              {cars.map((car) => (
                <th key={car.id} className="p-4 text-left border-l border-slate-200 relative align-top">
                  <div className="pr-8">
                    <h3 className="text-base font-extrabold text-[#173559] truncate">{car.make} {car.model}</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider truncate">{car.variant}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-[#173559] border border-slate-200">
                      {car.bodyType}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemoveCar(car)}
                    className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-400 border border-slate-200 hover:border-rose-200 transition-all cursor-pointer"
                    title="Remove from comparison"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
            {/* Price */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Ex-Showroom Price
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 font-black text-[#F75D34] text-lg">
                  ₹ {car.price.toFixed(2)} Lakh
                </td>
              ))}
            </tr>

            {/* Fuel Type */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Fuel Type
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 font-semibold text-[#173559]">
                  {car.fuelType}
                </td>
              ))}
            </tr>

            {/* Mileage */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Fuel Economy / Range
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 font-semibold">
                  <div className="flex items-center gap-1.5">
                    <Gauge className="w-4 h-4 text-[#F75D34] shrink-0" />
                    <span>
                      {car.mileage} {car.fuelType === 'EV' ? 'km/charge' : car.fuelType === 'CNG' ? 'km/kg' : 'kmpl'}
                    </span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Safety Rating */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Safety Rating
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-semibold text-slate-800">{car.safetyRating} Star GNCAP</span>
                    <div className="text-amber-500 text-xs hidden sm:block">
                      {'★'.repeat(car.safetyRating)}
                    </div>
                  </div>
                </td>
              ))}
            </tr>

            {/* Transmission */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Transmission
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Settings className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{car.transmission === 'Both' ? 'Manual & Automatic' : car.transmission}</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Seating Capacity */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Seating Capacity
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{car.seatingCapacity} Seater</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Key Features */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Key Features
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 align-top">
                  <div className="flex flex-wrap gap-1">
                    {car.features.map((feature, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[10px] font-semibold text-slate-600">
                        {feature}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>

            {/* Maintenance & Resale */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Ownership Ratings
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 text-xs space-y-1">
                  <p><strong className="text-slate-500">Maintenance:</strong> <span className={`font-bold ${car.maintenance === 'Low' ? 'text-emerald-600' : car.maintenance === 'Medium' ? 'text-amber-600' : 'text-rose-600'}`}>{car.maintenance}</span></p>
                  <p><strong className="text-slate-500">Resale Value:</strong> <span className={`font-bold ${car.resaleValue === 'Excellent' ? 'text-emerald-600' : car.resaleValue === 'Good' ? 'text-[#F75D34]' : 'text-slate-600'}`}>{car.resaleValue}</span></p>
                  <p><strong className="text-slate-500">Performance:</strong> <span className="font-semibold text-slate-700">{car.performance}</span></p>
                </td>
              ))}
            </tr>

            {/* Pros */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Pros
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 align-top text-xs">
                  <ul className="list-disc pl-4 space-y-1 text-slate-600">
                    {car.pros.map((pro, i) => (
                      <li key={i}>{pro}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* Cons */}
            <tr>
              <td className="p-4 font-bold text-[#173559] bg-slate-50/20 sticky left-0 z-10 shadow-[1px_0_0_0_rgba(226,232,240,1)]">
                Cons
              </td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 border-l border-slate-200 align-top text-xs">
                  <ul className="list-disc pl-4 space-y-1 text-slate-600">
                    {car.cons.map((con, i) => (
                      <li key={i}>{con}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
