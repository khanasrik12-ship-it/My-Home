
import React, { useState } from 'react';
import { getMenuRecommendation } from '../services/geminiService';

const MenuExplorer: React.FC = () => {
  const [culture, setCulture] = useState('');
  const [preferences, setPreferences] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const recommendation = await getMenuRecommendation(culture, preferences);
    setResult(recommendation);
    setLoading(false);
  };

  return (
    <section id="menu" className="py-24 bg-stone-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-stone-900">Custom Corporate Menu Design</h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            Use our AI Culinary Consultant to see how Bengali food fits your unique company culture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <form onSubmit={handleRecommend} className="bg-white p-8 rounded-3xl shadow-xl border border-stone-200">
            <div className="mb-6">
              <label className="block text-sm font-bold text-stone-700 uppercase tracking-wider mb-2">Company Culture</label>
              <input 
                type="text" 
                placeholder="e.g., Tech Startup in SF, High-Energy Finance, Creative Studio..."
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 focus:border-transparent transition-all outline-none"
                value={culture}
                onChange={(e) => setCulture(e.target.value)}
                required
              />
            </div>
            <div className="mb-8">
              <label className="block text-sm font-bold text-stone-700 uppercase tracking-wider mb-2">Dietary Preferences</label>
              <textarea 
                placeholder="e.g., Mostly Vegan, loves seafood, very health conscious, gluten-free focus..."
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 focus:border-transparent transition-all outline-none h-32"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                required
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-amber-600 text-white rounded-xl font-bold text-lg hover:bg-amber-700 transition-all flex items-center justify-center gap-3"
            >
              {loading ? 'Consulting Our Chefs...' : 'Generate My Menu'}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
          </form>

          <div className="min-h-[400px]">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full text-stone-500 animate-pulse">
                <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-lg">Blending authentic spices for your profile...</p>
              </div>
            ) : result ? (
              <div className="bg-stone-900 text-stone-50 p-8 rounded-3xl shadow-2xl relative">
                <div className="absolute top-4 right-4 text-amber-500/20 text-6xl font-bold serif">My Home</div>
                <h3 className="text-3xl font-bold mb-4 text-amber-500">{result.menuTitle}</h3>
                <p className="text-stone-400 mb-8 italic leading-relaxed">"{result.reasoning}"</p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-amber-200 mb-3 border-b border-stone-800 pb-1">Vegan Focus</h4>
                    <ul className="grid grid-cols-1 gap-1">
                      {result.veganOptions.map((opt: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-stone-300">
                          <span className="text-amber-500 text-lg">✦</span> {opt}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-stone-400 mb-3 border-b border-stone-800 pb-1 text-green-400">Vegetarian</h4>
                    <ul className="grid grid-cols-1 gap-1">
                      {result.vegOptions.map((opt: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-stone-300">
                          <span className="text-green-500 text-lg">✦</span> {opt}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-red-400 mb-3 border-b border-stone-800 pb-1">Non-Veg Signature</h4>
                    <ul className="grid grid-cols-1 gap-1">
                      {result.nonVegOptions.map((opt: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-stone-300">
                          <span className="text-red-500 text-lg">✦</span> {opt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-stone-300 rounded-3xl text-stone-400 p-8 text-center">
                <p className="text-lg">Your curated corporate menu will appear here.</p>
                <p className="text-sm">Submit your culture and preferences to start.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuExplorer;
