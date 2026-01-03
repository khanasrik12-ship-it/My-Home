
import React from 'react';

const Story: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="bengal-pattern absolute inset-0 z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-stone-200 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/founders/800/1000" 
                alt="Two Founders from Kolkata" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-amber-500 text-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
              <span className="text-5xl font-bold mb-2 block">100%</span>
              <p className="font-bold uppercase tracking-widest text-sm mb-2">Authenticity Guarantee</p>
              <p className="text-amber-50 text-sm">Every recipe comes from our ancestral kitchens in West Bengal.</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-stone-900">Two People, One Massive Dream.</h2>
            <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
              <p>
                We started <span className="text-red-900 font-bold serif">My Home</span> in a small kitchen in Kolkata with a simple realization: 
                while Indian food is globally loved, the specific, soul-warming diversity of Bengali cuisine is almost invisible in the West.
              </p>
              <p>
                Bengali food is unique—it's one of the few cuisines where courses are strictly served separately, emphasizing subtle balance. 
                From the sharp bite of mustard in <span className="italic">Shorshe Ilish</span> to the creamy sweetness of <span className="italic">Mishti Doi</span>, 
                it is a sophisticated culinary system perfect for high-performance corporate environments.
              </p>
              <p className="font-semibold text-stone-800">
                We're ready to fly to you. We're ready to host you. We're ready to build a new standard of corporate health and happiness.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-12 h-12 rounded-full border-4 border-white shadow-md" alt="Customer" />
                ))}
              </div>
              <p className="text-sm font-bold text-stone-500 uppercase tracking-widest">
                Trusted by 50+ local events in Kolkata
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
