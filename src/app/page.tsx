'use client';

import React, { useState, useEffect, useRef } from 'react';
import { UserPreferences, RecommendationResult, Car } from '../types/car';
import { INDIAN_CARS_DATA } from '../data/indianCars';
import PreferenceForm from '../components/PreferenceForm';
import CarCard from '../components/CarCard';
import Shortlist from '../components/Shortlist';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { 
  Heart, 
  Sparkles, 
  Car as CarIcon, 
  AlertTriangle, 
  RotateCcw,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Flame
} from 'lucide-react';

export default function Home() {
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [savedCars, setSavedCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isShortlistOpen, setIsShortlistOpen] = useState<boolean>(false);
  const [nlQuery, setNlQuery] = useState<string>('');
  
  // Explore All Cars State
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [bodyTypeFilter, setBodyTypeFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [activeTab, setActiveTab] = useState<'ai' | 'browse'>('ai');

  // AI Chat Box State
  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);

  // Load saved shortlist from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ai_car_shortlist');
      if (stored) {
        setSavedCars(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Error reading localStorage:', err);
    }
  }, []);

  // Save shortlist to localStorage whenever it changes
  const saveToLocalStorage = (newList: Car[]) => {
    try {
      localStorage.setItem('ai_car_shortlist', JSON.stringify(newList));
    } catch (err) {
      console.error('Error writing to localStorage:', err);
    }
  };

  const handleToggleSave = (car: Car) => {
    let updated: Car[];
    if (savedCars.some((c) => c.id === car.id)) {
      updated = savedCars.filter((c) => c.id !== car.id);
    } else {
      updated = [...savedCars, car];
    }
    setSavedCars(updated);
    saveToLocalStorage(updated);
  };

  const handleRemoveCar = (car: Car) => {
    const updated = savedCars.filter((c) => c.id !== car.id);
    setSavedCars(updated);
    saveToLocalStorage(updated);
  };

  // Submit standard preference form
  const handleFormSubmit = async (preferences: UserPreferences) => {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch recommendations.');
      }

      const data = await response.json();
      setRecommendations(data.recommendations || []);
      setChatMessages([
        { sender: 'bot', text: `Hi! I'm your AI consultant. I've matched the ${data.recommendations?.[0]?.car.make} ${data.recommendations?.[0]?.car.model}, ${data.recommendations?.[1]?.car.make} ${data.recommendations?.[1]?.car.model}, and ${data.recommendations?.[2]?.car.make} ${data.recommendations?.[2]?.car.model} to your preferences. Ask me any follow-up comparison questions (e.g. "Which has cheaper spares?" or "Which feels roomier?")!` }
      ]);
      
      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Submit Ask AI natural language query
  const handleNlQuerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    setRecommendations([]);
    setActiveTab('ai');

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: nlQuery }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to parse search query.');
      }

      const data = await response.json();
      setRecommendations(data.recommendations || []);
      setChatMessages([
        { sender: 'bot', text: `Hi! I'm your AI consultant. I've matched the ${data.recommendations?.[0]?.car.make} ${data.recommendations?.[0]?.car.model}, ${data.recommendations?.[1]?.car.make} ${data.recommendations?.[1]?.car.model}, and ${data.recommendations?.[2]?.car.make} ${data.recommendations?.[2]?.car.model} to your query. Ask me any follow-up comparison questions (e.g. "Which has better safety?" or "Which is better for potholes?")!` }
      ]);
      
      // Auto-set the input box to the parsed values or let them know it parsed
      if (data.preferencesParsed) {
        const parsed = data.preferencesParsed;
        console.log('Parsed query fields: ', parsed);
      }

      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Submit AI follow-up chat message
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userMsg,
          cars: recommendations.map(r => r.car),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get a response from the chat assistant.');
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, { sender: 'bot', text: data.response }]);
    } catch (err: any) {
      console.error(err);
      setChatMessages(prev => [
        ...prev,
        { sender: 'bot', text: `Sorry, I encountered an error: ${err.message || 'Please try again.'}` },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Explore grid filter logic
  const filteredCars = INDIAN_CARS_DATA.filter((car) => {
    const matchesSearch = 
      car.make.toLowerCase().includes(searchFilter.toLowerCase()) ||
      car.model.toLowerCase().includes(searchFilter.toLowerCase()) ||
      car.variant.toLowerCase().includes(searchFilter.toLowerCase());
    
    const matchesBodyType = 
      bodyTypeFilter === 'All' || car.bodyType === bodyTypeFilter;

    return matchesSearch && matchesBodyType;
  });

  // Explore grid sort logic
  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'mileage') return b.mileage - a.mileage;
    if (sortBy === 'safety') return b.safetyRating - a.safetyRating;
    return a.id.localeCompare(b.id); // default
  });

  const bodyTypes = ['All', 'Hatchback', 'Sedan', 'Compact SUV', 'Mid SUV', 'Premium SUV', 'EV'];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#F75D34]/20 selection:text-[#F75D34] overflow-x-hidden">
      
      {/* Decorative Top Accent Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#F75D34] via-[#173559] to-[#F75D34]" />

      {/* Main Header */}
      <header className="sticky top-0 bg-white border-b border-slate-200 z-30 transition-all duration-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#F75D34] rounded-xl shadow-md">
              <CarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#173559] block leading-none">
                AUTO<span className="text-[#F75D34]">AI</span>
              </span>
              <span className="text-[9px] uppercase font-black tracking-widest text-slate-400 mt-0.5 block">
                India Buying Consultant
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Shortlist Floating Button */}
            <button
              onClick={() => setIsShortlistOpen(true)}
              className="relative py-2.5 px-4 rounded-xl text-xs font-bold bg-[#173559] hover:bg-[#0f243d] text-white transition-all flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Heart className={`w-4 h-4 text-white ${savedCars.length > 0 ? 'fill-current animate-heartbeat' : ''}`} />
              View Shortlist
              {savedCars.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#F75D34] text-white rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white shadow-md">
                  {savedCars.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section className="bg-gradient-to-b from-white to-[#F8FAFC] border-b border-slate-200 py-12 md:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-orange-50 text-[#F75D34] border border-orange-100 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> India's 1st Intelligent Car Recommendation Engine
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] text-[#173559]">
            Confused about which car to buy? <br className="hidden md:inline" />
            Find your <span className="text-[#F75D34]">perfect match</span> in minutes.
          </h1>
          <p className="text-sm md:text-base text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
            Specify your budget, family capacity, and fuel preference. Our matching algorithms and Gemini AI will guide you to a confident purchase.
          </p>

          {/* Ask AI Natural Language Search Bar */}
          <div className="max-w-2xl mx-auto pt-4">
            <form onSubmit={handleNlQuerySubmit} className="relative bg-white border border-slate-200 hover:border-slate-350 shadow-md hover:shadow-lg focus-within:ring-2 focus-within:ring-[#F75D34]/30 rounded-2xl p-1.5 flex items-center gap-2 transition-all">
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Ask AI: 'I drive 80 km daily and want low maintenance' or 'Best family SUV under 15 lakh'"
                value={nlQuery}
                onChange={(e) => setNlQuery(e.target.value)}
                className="w-full bg-transparent border-none text-[#173559] font-medium text-sm focus:outline-none placeholder-slate-400 py-2.5 px-1"
              />
              <button
                type="submit"
                className="py-2.5 px-5 bg-[#F75D34] hover:bg-[#e04f29] text-white text-xs font-extrabold rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
              >
                Ask AI
              </button>
            </form>
            
            {/* Quick Prompts Helper */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs text-slate-400">
              <span className="font-bold uppercase tracking-wider text-[9px] text-slate-500">Try searching:</span>
              <button 
                onClick={() => { setNlQuery('Best family SUV under 15 lakh'); }}
                className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-slate-500 transition-all font-semibold cursor-pointer"
              >
                "SUV under 15 Lakh"
              </button>
              <button 
                onClick={() => { setNlQuery('I drive 80 km daily and want low maintenance'); }}
                className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-slate-500 transition-all font-semibold cursor-pointer"
              >
                "Daily 80 km run & low maintenance"
              </button>
              <button 
                onClick={() => { setNlQuery('Safe sedan for long highway road trips'); }}
                className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-slate-500 transition-all font-semibold cursor-pointer"
              >
                "Safe highway Sedan"
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('ai')}
            className={`py-3.5 px-6 font-extrabold text-sm tracking-tight border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'ai'
                ? 'border-[#F75D34] text-[#F75D34]'
                : 'border-transparent text-slate-500 hover:text-[#173559]'
            }`}
          >
            <Sparkles className="w-4 h-4" /> AI Finder Form
          </button>
          <button
            onClick={() => setActiveTab('browse')}
            className={`py-3.5 px-6 font-extrabold text-sm tracking-tight border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'browse'
                ? 'border-[#F75D34] text-[#F75D34]'
                : 'border-transparent text-slate-500 hover:text-[#173559]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" /> Browse All 30 Indian Cars
          </button>
        </div>

        {/* Tab 1: AI Finder Form */}
        {activeTab === 'ai' && (
          <section className="max-w-3xl mx-auto">
            <PreferenceForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </section>
        )}

        {/* Tab 2: Browse All Cars */}
        {activeTab === 'browse' && (
          <section className="space-y-6">
            
            {/* Explore Filters */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
              
              {/* Search filter */}
              <div className="relative w-full md:w-1/3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search model, make, or variant..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#F75D34] text-xs font-semibold text-[#173559] placeholder-slate-400"
                />
              </div>

              {/* Sorting and body type options */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <select
                  value={bodyTypeFilter}
                  onChange={(e) => setBodyTypeFilter(e.target.value)}
                  className="p-2.5 bg-slate-50 border border-slate-200 text-xs font-extrabold text-[#173559] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#F75D34] cursor-pointer"
                >
                  <option value="All">All Body Types</option>
                  {bodyTypes.slice(1).map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2.5 bg-slate-50 border border-slate-200 text-xs font-extrabold text-[#173559] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#F75D34] cursor-pointer"
                >
                  <option value="featured">Featured Index</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="mileage">Best Mileage</option>
                  <option value="safety">Highest GNCAP Safety</option>
                </select>
              </div>

            </div>

            {/* Results Grid */}
            {sortedCars.length === 0 ? (
              <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
                <p className="text-sm font-bold text-slate-400">No cars found matching current filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {sortedCars.map((car) => {
                  const recommendationMock: RecommendationResult = {
                    car,
                    matchScore: 90, // mock placeholder
                    aiExplanation: car.userReviewSummary
                  };

                  return (
                    <CarCard
                      key={car.id}
                      result={recommendationMock}
                      index={100} // ignore rank badge
                      isSaved={savedCars.some((c) => c.id === car.id)}
                      onToggleSave={handleToggleSave}
                    />
                  );
                })}
              </div>
            )}

          </section>
        )}

        {/* Loading Indicator for Recommendations */}
        {isLoading && (
          <div className="space-y-6 pt-6 scroll-mt-20">
            <h2 className="text-2xl font-black text-[#173559] tracking-tight animate-pulse">
              Calculating Perfect Matches...
            </h2>
            <LoadingSkeleton />
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="max-w-3xl mx-auto bg-rose-50 border border-rose-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
            <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="text-sm font-black text-rose-800 uppercase tracking-wide">Failed to generate matches</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {error}
              </p>
              <button 
                onClick={() => setError(null)}
                className="mt-2 text-xs font-bold text-[#F75D34] hover:text-[#e04f29] underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Dismiss and try again
              </button>
            </div>
          </div>
        )}

        {/* AI Recommendations Results Section */}
        {recommendations.length > 0 && !isLoading && (
          <section ref={resultsRef} className="space-y-6 pt-6 scroll-mt-20">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl font-black text-[#173559] tracking-tight flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F75D34]" /> Your Top 3 Recommendations
                </h2>
                <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">
                  Ranked by customized matching algorithms and detailed by Gemini AI
                </p>
              </div>
              <div className="text-[10px] text-slate-400 font-bold mt-2 md:mt-0 flex items-center gap-1.5 uppercase tracking-wide">
                Excludes local road taxes, RTO, and insurance.
              </div>
            </div>

            {/* Grid of Recommended Results */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendations.map((result, idx) => (
                <CarCard
                  key={result.car.id}
                  result={result}
                  index={idx}
                  isSaved={savedCars.some((c) => c.id === result.car.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>

            {/* Stretch Goal: Follow-up Chat Box */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm max-w-3xl mx-auto mt-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-orange-50 text-[#F75D34] rounded-lg">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">Ask follow-up questions</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Powered by Gemini AI using these recommendations as context
                  </p>
                </div>
              </div>

              {/* Chat Message History */}
              <div className="space-y-3 max-h-[250px] overflow-y-auto mb-4 border border-slate-100 rounded-2xl p-4 bg-slate-50">
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2 text-xs font-semibold leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#173559] text-white rounded-br-none shadow-sm'
                          : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-slate-400 border border-slate-200 rounded-2xl rounded-bl-none px-4 py-2 text-xs font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Send Chat input form */}
              <form onSubmit={handleSendChatMessage} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask something like: 'Which has better backseat space?', 'Compare their boot space', etc."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatLoading}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-[#173559] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#F75D34] focus:bg-white transition-all disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !chatInput.trim()}
                  className="px-5 bg-[#F75D34] hover:bg-[#e04f29] disabled:bg-slate-200 text-white disabled:text-slate-400 text-xs font-bold rounded-2xl transition-all shadow-sm flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  Ask AI
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      {/* Shortlist Slide-Over Drawer */}
      <Shortlist
        savedCars={savedCars}
        onRemoveCar={handleRemoveCar}
        isOpen={isShortlistOpen}
        onClose={() => setIsShortlistOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-20 bg-white py-10 text-slate-400 text-xs">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} AI Car Buying Assistant India. Designed for Indian buyers.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-[#F75D34] font-bold">Next.js 15</span>, <span className="text-[#173559] font-bold">Tailwind CSS v4</span>, and <span className="text-violet-500 font-bold">Gemini API</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
