'use client';

import React, { useState, useEffect } from 'react';
import { Car } from '../../types/car';
import { INDIAN_CARS_DATA } from '../../data/indianCars';
import CompareTable from '../../components/CompareTable';
import { ChevronLeft, Plus, Car as CarIcon, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
  const [comparedCars, setComparedCars] = useState<Car[]>([]);
  const [showAddSelect, setShowAddSelect] = useState<boolean>(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ai_car_shortlist');
      if (stored) {
        setComparedCars(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Error loading shortlist for comparison:', err);
    }
  }, []);

  const saveAndSetList = (newList: Car[]) => {
    setComparedCars(newList);
    try {
      localStorage.setItem('ai_car_shortlist', JSON.stringify(newList));
    } catch (err) {
      console.error('Error saving shortlist:', err);
    }
  };

  const handleRemoveCar = (car: Car) => {
    const updated = comparedCars.filter((c) => c.id !== car.id);
    saveAndSetList(updated);
  };

  const handleAddCar = (carId: string) => {
    if (!carId) return;
    const carToAdd = INDIAN_CARS_DATA.find((c) => c.id === carId);
    if (carToAdd && !comparedCars.some((c) => c.id === carId)) {
      const updated = [...comparedCars, carToAdd];
      saveAndSetList(updated);
    }
    setShowAddSelect(false);
  };

  // Get list of cars that are NOT currently in comparison
  const availableToCompare = INDIAN_CARS_DATA.filter(
    (car) => !comparedCars.some((c) => c.id === car.id)
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16 font-sans">
      {/* Top Header Navigation */}
      <header className="sticky top-0 bg-white border-b border-slate-200 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link 
              href="/"
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-[#173559] transition-all flex items-center justify-center border border-slate-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="font-extrabold text-base tracking-tight text-[#173559] flex items-center gap-2">
                AUTO<span className="text-[#F75D34]">AI</span> Comparison Portal
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {comparedCars.length < 4 && availableToCompare.length > 0 && (
              <div className="relative">
                {showAddSelect ? (
                  <select
                    onChange={(e) => handleAddCar(e.target.value)}
                    defaultValue=""
                    className="p-2.5 bg-slate-50 border border-slate-250 text-[#173559] font-bold text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-[#F75D34] cursor-pointer"
                  >
                    <option value="" disabled>Choose car to add...</option>
                    {availableToCompare.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.make} {c.model} (₹{c.price}L)
                      </option>
                    ))}
                  </select>
                ) : (
                  <button
                    onClick={() => setShowAddSelect(true)}
                    className="py-2.5 px-4 bg-[#173559] hover:bg-[#0f243d] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Car to Compare
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Banner Details */}
        <section className="space-y-2">
          <h1 className="text-3xl font-black text-[#173559] tracking-tight">
            Side-by-Side Car Comparison
          </h1>
          <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
            Compare ex-showroom pricing, safety ratings, mileage efficiency, dimensions, and expert consultant summaries to finalize your buying choice.
          </p>
        </section>

        {/* Compare Dashboard */}
        <section>
          <CompareTable 
            cars={comparedCars} 
            onRemoveCar={handleRemoveCar} 
          />
        </section>
        
        {/* Tip section */}
        {comparedCars.length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex gap-3 text-xs leading-relaxed max-w-3xl">
            <HelpCircle className="w-5 h-5 text-[#F75D34] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-bold text-[#173559] uppercase tracking-wide">How to choose between them?</h4>
              <p className="text-slate-600">
                Focus on the <strong>ownership ratings</strong> and <strong>mileage efficiency</strong> lines. If your monthly commute is high (&gt;1500 km), give heavy preference to CNG, hybrid, or EV options. For highway stability and safety, select the model with the 5-star GNCAP safety marking.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-xs py-8 border-t border-slate-200 mt-20">
        <p>© {new Date().getFullYear()} AI Car buying Assistant. Designed for Indian consumers.</p>
      </footer>
    </div>
  );
}
