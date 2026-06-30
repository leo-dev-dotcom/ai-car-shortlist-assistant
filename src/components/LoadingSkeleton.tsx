'use client';

import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
      {[1, 2, 3].map((item) => (
        <div 
          key={item} 
          className="flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
        >
          {/* Header */}
          <div className="p-5 pb-0 flex justify-between items-center">
            <div className="h-6 w-20 bg-slate-200 rounded-full"></div>
            <div className="h-7 w-24 bg-slate-200 rounded-xl"></div>
          </div>

          {/* Details */}
          <div className="p-5 flex-grow space-y-4">
            {/* Title */}
            <div className="space-y-2">
              <div className="h-6 w-2/3 bg-slate-200 rounded"></div>
              <div className="h-3 w-1/3 bg-slate-100 rounded"></div>
            </div>

            {/* Price */}
            <div className="h-9 w-1/2 bg-slate-200 rounded mt-2"></div>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-slate-200"></div>
                  <div className="space-y-1 w-full">
                    <div className="h-2 w-1/2 bg-slate-150 rounded"></div>
                    <div className="h-3 w-2/3 bg-slate-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Review Summary Card */}
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
              <div className="h-3 w-1/3 bg-slate-200 rounded"></div>
              <div className="h-3 w-full bg-slate-150 rounded"></div>
              <div className="h-3 w-5/6 bg-slate-150 rounded"></div>
            </div>

            {/* Features list */}
            <div className="space-y-1.5">
              <div className="h-2.5 w-1/4 bg-slate-200 rounded"></div>
              <div className="flex flex-wrap gap-1">
                {[1, 2, 3].map((f) => (
                  <div key={f} className="h-5 w-16 bg-slate-100 rounded"></div>
                ))}
              </div>
            </div>

            {/* Pros & Cons Section */}
            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
              <div className="space-y-2">
                <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
                <div className="h-3 w-full bg-slate-100 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
                <div className="h-3 w-full bg-slate-100 rounded"></div>
              </div>
            </div>
          </div>

          {/* Button footer */}
          <div className="p-5 pt-0 mt-auto border-t border-slate-50">
            <div className="h-10 w-full bg-slate-200 rounded-xl"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
