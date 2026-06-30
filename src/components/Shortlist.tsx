'use client';

import React from 'react';
import { Car } from '../types/car';
import { 
  X, 
  Trash2, 
  Heart, 
  Shield, 
  Gauge, 
  Car as CarIcon, 
  Layers,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

interface ShortlistProps {
  savedCars: Car[];
  onRemoveCar: (car: Car) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Shortlist({ savedCars, onRemoveCar, isOpen, onClose }: ShortlistProps) {
  const carCount = savedCars.length;
  const avgPrice = carCount > 0 
    ? (savedCars.reduce((sum, car) => sum + car.price, 0) / carCount).toFixed(2)
    : '0.00';
  
  const fuelCounts = savedCars.reduce((acc, car) => {
    acc[car.fuelType] = (acc[car.fuelType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Drawer Panel */}
      <div 
        className={`fixed inset-y-0 right-0 max-w-md w-full bg-white border-l border-slate-200 shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#F75D34] fill-[#F75D34]" />
            <h2 className="text-lg font-black text-[#173559] tracking-tight">Your Saved Shortlist</h2>
            <span className="ml-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#173559] text-white border border-[#173559]">
              {carCount}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-grow p-6 overflow-y-auto space-y-4">
          {carCount === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center bg-slate-50">
                <Heart className="w-6 h-6 text-slate-350" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#173559]">Shortlist is empty</p>
                <p className="text-xs text-slate-400 max-w-[240px] mt-1 mx-auto leading-relaxed">
                  Explore recommended cars or browse all options, and save them here to compare side-by-side.
                </p>
              </div>
            </div>
          ) : (
            savedCars.map((car) => (
              <div 
                key={car.id} 
                className="group relative flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50 transition-all duration-200"
              >
                {/* Car Spec Summary */}
                <div className="flex-grow space-y-1.5">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#173559] group-hover:text-[#F75D34] transition-colors">
                      {car.make} {car.model}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {car.variant} • {car.bodyType}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-base font-black text-[#F75D34]">₹ {car.price.toFixed(2)} Lakh</span>
                  </div>

                  {/* Micro specs grid */}
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500 font-semibold">
                    <span className="flex items-center gap-1">
                      <Gauge className="w-3 h-3 text-[#F75D34]" /> {car.mileage} {car.fuelType === 'EV' ? 'km range' : 'kmpl'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-emerald-500" /> {car.safetyRating}★
                    </span>
                    <span className="flex items-center gap-1">
                      <CarIcon className="w-3 h-3 text-[#173559]" /> {car.fuelType}
                    </span>
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onRemoveCar(car)}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 hover:border-rose-200 text-slate-400 transition-all cursor-pointer shadow-sm self-start"
                  title="Remove from shortlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Panel with Compare & Analytics */}
        {carCount > 0 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Shortlist Analytics
              </h3>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 bg-white border border-slate-200 rounded-lg">
                  <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Avg Price</p>
                  <p className="text-sm font-extrabold text-[#F75D34] mt-1.5">₹ {avgPrice} Lakh</p>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg">
                  <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Fuel Split</p>
                  <p className="text-[10px] font-extrabold text-[#173559] mt-1.5 truncate">
                    {Object.entries(fuelCounts)
                      .map(([fuel, count]) => `${count} ${fuel}`)
                      .join(', ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Compare Button */}
            <Link
              href="/compare"
              onClick={onClose}
              className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#173559] hover:bg-[#0f243d] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              Compare Shortlisted Cars <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="text-[9px] text-slate-400 text-center leading-relaxed">
              Selections are saved locally in your browser storage.
            </div>
          </div>
        )}
      </div>
    </>
  );
}
