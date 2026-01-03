
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import MenuExplorer from './components/MenuExplorer';
import Partnership from './components/Partnership';
import ChefSection from './components/ChefSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Smooth scroll implementation
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (!targetId) return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.getBoundingClientRect().top + window.pageYOffset - 80,
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 selection:bg-red-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
              <div className="max-w-md">
                <h3 className="text-3xl font-bold mb-4">Starting with Bengal.</h3>
                <p className="text-stone-600">Our journey begins with the subtle and complex flavors of West Bengal. We will eventually expand to cover every glorious region of India.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
                <div className="text-sm font-bold tracking-widest uppercase">Vegan 🌱</div>
                <div className="text-sm font-bold tracking-widest uppercase">Vegetarian 🥗</div>
                <div className="text-sm font-bold tracking-widest uppercase">Non-Veg 🍗</div>
                <div className="text-sm font-bold tracking-widest uppercase">Kolkata Native 🇮🇳</div>
              </div>
            </div>
          </div>
        </section>

        <Story />
        <MenuExplorer />
        <Partnership />
        <ChefSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
