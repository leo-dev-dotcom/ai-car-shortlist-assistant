'use client';

import React, { useState } from 'react';
import { UserPreferences } from '../types/car';
import { 
  IndianRupee, 
  Users, 
  Car, 
  Shield, 
  Gauge, 
  Cpu, 
  Zap,
  Wrench,
  TrendingUp,
  Navigation,
  Sparkles,
  HelpCircle,
  Clock
} from 'lucide-react';

interface PreferenceFormProps {
  onSubmit: (preferences: UserPreferences) => void;
  isLoading: boolean;
}

export default function PreferenceForm({ onSubmit, isLoading }: PreferenceFormProps) {
  const [budget, setBudget] = useState<number>(15); // Default 15 Lakh
  const [familySize, setFamilySize] = useState<number>(5); // Default 5 members
  const [monthlyRunning, setMonthlyRunning] = useState<number>(1200); // Default 1200 km
  const [usageType, setUsageType] = useState<UserPreferences['usageType']>('Mixed');
  const [fuelType, setFuelType] = useState<UserPreferences['fuelType']>('Any');
  const [priority, setPriority] = useState<UserPreferences['priority']>('Safety');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      budget,
      familySize,
      monthlyRunning,
      usageType,
      fuelType,
      priority,
    });
  };

  const familyOptions = [
    { label: 'Couple / Small (2-3)', value: 2 },
    { label: 'Standard Family (4)', value: 4 },
    { label: 'Medium Family (5)', value: 5 },
    { label: 'Large Joint Family (7+)', value: 7 },
  ];

  const usageOptions: { label: string; value: UserPreferences['usageType']; description: string; icon: React.ReactNode }[] = [
    { 
      label: 'City', 
      value: 'City', 
      description: 'Tight urban streets, bumper traffic, easy parking',
      icon: <Navigation className="w-5 h-5 text-[#173559]" /> 
    },
    { 
      label: 'Highway', 
      value: 'Highway', 
      description: 'Frequent inter-city drives, high stability, ADAS safety',
      icon: <Gauge className="w-5 h-5 text-[#173559]" /> 
    },
    { 
      label: 'Mixed', 
      value: 'Mixed', 
      description: 'An even split between daily commute & weekend runs',
      icon: <Car className="w-5 h-5 text-[#173559]" /> 
    },
  ];

  const fuelOptions: { label: string; value: UserPreferences['fuelType'] }[] = [
    { label: 'Petrol', value: 'Petrol' },
    { label: 'Diesel', value: 'Diesel' },
    { label: 'CNG', value: 'CNG' },
    { label: 'EV', value: 'EV' },
    { label: 'Any Fuel', value: 'Any' },
  ];

  const priorityOptions: { label: string; value: UserPreferences['priority']; description: string; icon: React.ReactNode; colorClass: string }[] = [
    { 
      label: 'Safety First', 
      value: 'Safety', 
      description: 'High GNCAP stars, heavy build thud, ADAS',
      icon: <Shield className="w-5 h-5" />,
      colorClass: 'border-emerald-200 hover:border-emerald-500 text-emerald-600 bg-emerald-50'
    },
    { 
      label: 'Max Mileage', 
      value: 'Mileage', 
      description: 'Lowest fuel consumption, high Kmpl / range',
      icon: <Gauge className="w-5 h-5" />,
      colorClass: 'border-sky-200 hover:border-sky-500 text-sky-600 bg-sky-50'
    },
    { 
      label: 'Features & Tech', 
      value: 'Features', 
      description: 'Sunroof, ventilated seats, screens, premium sound',
      icon: <Cpu className="w-5 h-5" />,
      colorClass: 'border-purple-200 hover:border-purple-500 text-purple-600 bg-purple-50'
    },
    { 
      label: 'Resale Value', 
      value: 'Resale Value', 
      description: 'High buyer demand, minimal resale depreciation',
      icon: <TrendingUp className="w-5 h-5" />,
      colorClass: 'border-amber-200 hover:border-amber-500 text-amber-600 bg-amber-50'
    },
    { 
      label: 'Performance', 
      value: 'Performance', 
      description: 'Turbo power, DSG/DCT gearboxes, driving fun',
      icon: <Zap className="w-5 h-5" />,
      colorClass: 'border-rose-200 hover:border-rose-500 text-rose-600 bg-rose-50'
    },
    { 
      label: 'Low Maintenance', 
      value: 'Low Maintenance', 
      description: 'Maruti/Toyota reliability, cheap spares & service',
      icon: <Wrench className="w-5 h-5" />,
      colorClass: 'border-teal-200 hover:border-teal-500 text-teal-600 bg-teal-50'
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
      
      {/* Budget Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <IndianRupee className="w-4 h-4 text-[#F75D34]" /> Maximum Ex-Showroom Budget
          </label>
          <span className="text-2xl font-extrabold text-[#F75D34]">
            ₹ {budget} Lakh
          </span>
        </div>
        <input
          type="range"
          min="5"
          max="35"
          step="1"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#F75D34] focus:outline-none"
        />
        <div className="flex justify-between text-xs text-slate-400 font-bold">
          <span>₹ 5 Lakh</span>
          <span>₹ 20 Lakh</span>
          <span>₹ 35 Lakh+</span>
        </div>
      </div>

      {/* Seating and Running Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Family Size Selection */}
        <div className="space-y-3">
          <label className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#173559]" /> Seating Capacity Needs
          </label>
          <select 
            value={familySize}
            onChange={(e) => setFamilySize(Number(e.target.value))}
            className="w-full p-3 bg-slate-50 border border-slate-200 text-[#173559] font-bold rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F75D34] transition-all cursor-pointer"
          >
            {familyOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Monthly Running Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#173559]" /> Monthly Driving Run
            </label>
            <span className="text-sm font-extrabold text-[#173559]">
              {monthlyRunning.toLocaleString()} km
            </span>
          </div>
          <input
            type="range"
            min="300"
            max="3000"
            step="100"
            value={monthlyRunning}
            onChange={(e) => setMonthlyRunning(Number(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#173559] focus:outline-none"
          />
          <div className="flex justify-between text-xs text-slate-400 font-bold">
            <span>City (300 km)</span>
            <span>Avg (1200 km)</span>
            <span>High (3000 km+)</span>
          </div>
        </div>

      </div>

      {/* Fuel Type Selection */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Car className="w-4 h-4 text-[#173559]" /> Fuel Preference
        </label>
        <div className="flex flex-wrap gap-2">
          {fuelOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFuelType(opt.value)}
              className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                fuelType === opt.value
                  ? 'bg-[#173559] border-[#173559] text-white shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Usage Type Selection */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Navigation className="w-4 h-4 text-[#173559]" /> Usage Distribution
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {usageOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setUsageType(opt.value)}
              className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                usageType === opt.value
                  ? 'bg-slate-50 border-[#173559] ring-1 ring-[#173559] shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50/50'
              }`}
            >
              <div className={`p-2 rounded-lg ${usageType === opt.value ? 'bg-slate-100' : 'bg-slate-50'}`}>
                {opt.icon}
              </div>
              <div>
                <p className="font-extrabold text-sm text-[#173559]">
                  {opt.label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {opt.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Priority Options */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-[#173559]" /> What is your absolute top priority?
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {priorityOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPriority(opt.value)}
              className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                priority === opt.value
                  ? 'bg-white border-[#F75D34] ring-1 ring-[#F75D34] shadow-sm'
                  : 'bg-slate-50/50 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                priority === opt.value 
                  ? 'bg-[#F75D34] text-white shadow-sm' 
                  : 'bg-white text-slate-500 border border-slate-100'
              }`}>
                {opt.icon}
              </div>
              <div>
                <p className="font-extrabold text-xs text-[#173559] uppercase tracking-wide">
                  {opt.label}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                  {opt.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3.5 px-6 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-md ${
          isLoading
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
            : 'bg-[#F75D34] text-white hover:bg-[#e04f29] hover:shadow-lg hover:shadow-orange-500/10 active:scale-[0.99] border border-[#F75D34]'
        }`}
      >
        {isLoading ? (
          <>
            <span className="w-5 h-5 border-2 border-slate-400 border-t-slate-600 rounded-full animate-spin"></span>
            Generating Indian Market Matches...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" /> Recommend Best Matches
          </>
        )}
      </button>
    </form>
  );
}
