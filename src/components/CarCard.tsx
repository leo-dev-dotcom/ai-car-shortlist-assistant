'use client';

import React, { useState } from 'react';
import { RecommendationResult, Car } from '../types/car';
import { 
  Heart, 
  Shield, 
  Gauge, 
  Settings, 
  Check, 
  X, 
  Sparkles, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  Info,
  TrendingUp,
  Wrench
} from 'lucide-react';

interface CarCardProps {
  result: RecommendationResult;
  isSaved: boolean;
  onToggleSave: (car: Car) => void;
  index: number; // 0, 1, 2 for recommendation rank
}

export default function CarCard({ result, isSaved, onToggleSave, index }: CarCardProps) {
  const { car, matchScore, aiExplanation, aiPros, aiCons, aiComparison } = result;
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Render SVG outlines based on bodyType
  const renderCarSVG = (bodyType: string) => {
    const color = isSaved ? '#F75D34' : '#173559';
    if (bodyType === 'Hatchback') {
      return (
        <svg viewBox="0 0 100 50" className="w-full h-24 text-slate-300" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 38 L25 38 A6 6 0 0 1 37 38 L63 38 A6 6 0 0 1 75 38 L90 38" />
          <circle cx="31" cy="38" r="6" fill="#f8fafc" />
          <circle cx="69" cy="38" r="6" fill="#f8fafc" />
          <path d="M10 38 L10 30 L22 25 L45 15 L68 15 L78 28 L90 28 L90 38 Z" fill={`${color}10`} />
          <path d="M22 25 L42 25 L42 16 M47 16 L47 25 L65 25 M68 25 L75 28" strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      );
    } else if (bodyType === 'Sedan') {
      return (
        <svg viewBox="0 0 100 50" className="w-full h-24 text-slate-300" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 38 L22 38 A6 6 0 0 1 34 38 L66 38 A6 6 0 0 1 78 38 L92 38" />
          <circle cx="28" cy="38" r="6" fill="#f8fafc" />
          <circle cx="72" cy="38" r="6" fill="#f8fafc" />
          <path d="M8 38 L8 30 L20 28 L35 16 L65 16 L76 28 L92 28 L92 38 Z" fill={`${color}10`} />
          <path d="M22 28 L42 28 L42 17 M48 17 L48 28 L72 28" strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      );
    } else if (bodyType === 'EV') {
      return (
        <svg viewBox="0 0 100 50" className="w-full h-24 text-slate-300" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 38 L25 38 A6 6 0 0 1 37 38 L63 38 A6 6 0 0 1 75 38 L90 38" />
          <circle cx="31" cy="38" r="6" fill="#f8fafc" />
          <circle cx="69" cy="38" r="6" fill="#f8fafc" />
          <path d="M10 38 L10 28 L25 24 L48 14 L72 14 L88 28 L90 38 Z" fill={`${color}10`} />
          <path d="M25 24 L46 24 L46 15 M52 15 L52 24 L82 24" strokeWidth="1" strokeOpacity="0.5" />
          <path d="M48 20 L52 20 M48 22 L52 22" stroke="#22c55e" strokeWidth="1.2" /> {/* Battery core represent */}
        </svg>
      );
    } else {
      // SUV types (Compact SUV, Mid SUV, Premium SUV)
      return (
        <svg viewBox="0 0 100 50" className="w-full h-24 text-slate-300" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 40 L22 40 A6 6 0 0 1 34 40 L68 40 A6 6 0 0 1 80 40 L92 40" />
          <circle cx="28" cy="40" r="6" fill="#f8fafc" />
          <circle cx="74" cy="40" r="6" fill="#f8fafc" />
          <path d="M8 40 L8 26 L18 24 L30 14 L75 14 L88 24 L92 24 L92 40 Z" fill={`${color}10`} />
          <path d="M30 11 L70 11" strokeWidth="1.2" strokeOpacity="0.7" /> {/* Roof Rails */}
          <path d="M22 24 L45 24 L45 15 M52 15 L52 24 L80 24" strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      );
    }
  };

  // Ranking decorations
  const rankStyles = [
    { badge: 'bg-[#F75D34] text-white', border: 'border-l-4 border-l-[#F75D34]' },
    { badge: 'bg-[#173559] text-white', border: 'border-l-4 border-l-[#173559]' },
    { badge: 'bg-slate-500 text-white', border: 'border-l-4 border-l-slate-400' }
  ];

  const currentRank = rankStyles[index] || { badge: 'bg-slate-400 text-white', border: 'border-l' };

  return (
    <div 
      className={`relative flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-[1.01] hover:shadow-lg shadow-sm ${currentRank.border}`}
    >
      {/* Top Header Row with Rank and Match */}
      <div className="p-4 pb-0 flex justify-between items-start">
        <div className="flex gap-2 items-center">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${currentRank.badge}`}>
            Match Rank #{index + 1}
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-[#173559] border border-slate-200">
            {car.bodyType}
          </span>
        </div>

        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 uppercase block tracking-wider text-[9px]">Match Fit</span>
          <span className="text-sm font-black text-[#F75D34]">{matchScore}% Match</span>
        </div>
      </div>

      {/* SVG Image Outline */}
      <div className="p-4 flex justify-center bg-slate-50/50 border-b border-slate-100">
        {renderCarSVG(car.bodyType)}
      </div>

      {/* Title & Technical Specs */}
      <div className="p-5 flex-grow space-y-4">
        <div>
          <h3 className="text-lg font-black text-[#173559] flex items-baseline gap-1">
            {car.make} <span className="text-slate-600 font-semibold">{car.model}</span>
          </h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            {car.variant}
          </p>
        </div>

        {/* Price Flag */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-[#F75D34]">₹ {car.price.toFixed(2)} Lakh</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ex-Showroom</span>
        </div>

        {/* Technical Specification Grid */}
        <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <Gauge className="w-4 h-4 text-[#F75D34] shrink-0" />
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Mileage</p>
              <p className="text-[#173559] font-bold mt-0.5">
                {car.mileage} {car.fuelType === 'EV' ? 'km/charge' : car.fuelType === 'CNG' ? 'km/kg' : 'kmpl'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Shield className="w-4 h-4 text-emerald-500 shrink-0" />
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Safety GNCAP</p>
              <p className="text-[#173559] font-bold mt-0.5">
                {'★'.repeat(car.safetyRating)}{'☆'.repeat(5 - car.safetyRating)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Settings className="w-4 h-4 text-[#173559] shrink-0" />
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Gearbox</p>
              <p className="text-[#173559] font-bold mt-0.5">{car.transmission === 'Both' ? 'Manual/Auto' : car.transmission}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Users className="w-4 h-4 text-sky-500 shrink-0" />
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Seating</p>
              <p className="text-[#173559] font-bold mt-0.5">{car.seatingCapacity} Seater</p>
            </div>
          </div>
        </div>

        {/* AI Insight Paragraph */}
        <div className="p-4 rounded-xl border border-orange-100 bg-orange-50/30 space-y-1.5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-1.5 opacity-10">
            <Sparkles className="w-6 h-6 text-[#F75D34]" />
          </div>
          <p className="text-[10px] font-extrabold text-[#F75D34] uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Consultant Insight
          </p>
          <p className="text-[11px] text-slate-600 leading-relaxed italic">
            "{aiExplanation}"
          </p>
        </div>

        {/* Collapsible Detailed AI Review */}
        <div className="border-t border-slate-100 pt-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between text-xs font-bold text-[#173559] hover:text-[#F75D34] transition-colors cursor-pointer"
          >
            <span>{isExpanded ? 'Hide Detailed Consultant Review' : 'View Detailed Consultant Review'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {isExpanded && (
            <div className="mt-3 space-y-3 text-xs animate-fadeIn">
              {/* Detailed Pros & Cons */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase text-emerald-600 tracking-wider">Pros</span>
                  <ul className="space-y-1.5 text-slate-600">
                    {(aiPros || car.pros).slice(0, 3).map((pro, i) => (
                      <li key={i} className="flex items-start gap-1 leading-tight">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase text-rose-600 tracking-wider">Cons</span>
                  <ul className="space-y-1.5 text-slate-600">
                    {(aiCons || car.cons).slice(0, 2).map((con, i) => (
                      <li key={i} className="flex items-start gap-1 leading-tight">
                        <X className="w-3 h-3 text-rose-500 shrink-0 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Ownership parameters */}
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded-lg text-[10px] text-slate-500 border border-slate-100">
                <span className="flex items-center gap-0.5"><Wrench className="w-3 h-3 text-slate-400" /> Maintenance: <strong>{car.maintenance}</strong></span>
                <span className="flex items-center gap-0.5"><TrendingUp className="w-3 h-3 text-slate-400" /> Resale: <strong>{car.resaleValue}</strong></span>
              </div>

              {/* Comparison Verdict */}
              {aiComparison && (
                <div className="bg-slate-50 p-3 rounded-lg border-l-2 border-slate-300">
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Market Comparison</p>
                  <p className="text-[11px] text-slate-600 leading-normal mt-0.5 italic">
                    "{aiComparison}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Features Checklist */}
        <div className="space-y-1.5">
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Key Highlights</p>
          <div className="flex flex-wrap gap-1">
            {car.features.slice(0, 3).map((feature, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-600 font-semibold border border-slate-200/50">
                {feature}
              </span>
            ))}
            {car.features.length > 3 && (
              <span className="px-2 py-0.5 rounded bg-slate-50 text-[10px] text-slate-400 font-semibold border border-slate-150">
                +{car.features.length - 3} More
              </span>
            )}
          </div>
        </div>

      </div>

      {/* Shortlist Footer Button */}
      <div className="p-4 pt-0 mt-auto border-t border-slate-50">
        <button
          onClick={() => onToggleSave(car)}
          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm cursor-pointer ${
            isSaved
              ? 'bg-[#F75D34] text-white hover:bg-[#e04f29]'
              : 'bg-white hover:bg-slate-50 text-[#173559] border border-slate-200 hover:border-slate-300'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-white animate-heartbeat' : 'text-[#173559]'}`} />
          {isSaved ? 'Remove from Shortlist' : 'Add to Shortlist'}
        </button>
      </div>
    </div>
  );
}
