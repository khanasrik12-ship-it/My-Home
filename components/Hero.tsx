
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-50 via-stone-50/90 to-transparent z-10" />
        <img 
          src="https://picsum.photos/seed/kolkata/1920/1080" 
          alt="Bengali Spice Market" 
          className="w-full h-full object-cover opacity-30 grayscale"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            Revolutionizing Corporate Canteens
          </span>
          <h1 className="text-6xl md:text-8xl font-bold text-stone-900 mb-8 leading-[1.1]">
            Authentic <span className="text-red-900">Bengali</span> Flavors for Global Innovators
          </h1>
          <p className="text-xl text-stone-600 mb-10 leading-relaxed max-w-lg">
            Underrated. Authentic. Unforgettable. We're bringing the rich culinary heritage of Kolkata 
            directly to US corporate tables. Vegan, Vegetarian, and Non-Vegetarian options designed 
            to fuel the world's brightest minds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#partnership"
              className="px-8 py-4 bg-red-900 text-white rounded-xl font-bold text-lg hover:bg-red-800 transition-all text-center shadow-xl shadow-red-900/30"
            >
              Start a Partnership
            </a>
            <a 
              href="#menu"
              className="px-8 py-4 bg-white border-2 border-stone-200 text-stone-800 rounded-xl font-bold text-lg hover:border-red-900 hover:text-red-900 transition-all text-center"
            >
              Explore Our Menu
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden xl:block">
        <div className="p-6 bg-white rounded-3xl shadow-2xl border border-stone-100 max-w-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-xl">2</div>
            <p className="text-sm font-bold uppercase tracking-widest text-stone-500 leading-tight">Founded by 2 Souls<br/>from Kolkata</p>
          </div>
          <p className="text-stone-600 italic leading-relaxed">
            "We believe food is the ultimate bridge between cultures. Bengali food isn't just a meal; it's an emotion we want to share with your company."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
