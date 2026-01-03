
import React, { useState } from 'react';

const Partnership: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    location: '',
    interest: 'Flying Founders to USA',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Constructing the mailto link to send details directly to the user's email
    const subject = `Partnership Inquiry from ${formData.companyName}`;
    const body = `Partnership Details:\n\nCompany: ${formData.companyName}\nLocation: ${formData.location}\nInterested In: ${formData.interest}\n\nMessage:\n${formData.message}`;
    
    const mailtoUrl = `mailto:khanasrik12@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open the email client
    window.location.href = mailtoUrl;
    setIsSubmitted(true);
  };

  return (
    <section id="partnership" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-red-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Authenticity Needs a Bridge</h2>
              <p className="text-xl text-red-100 mb-10 leading-relaxed">
                We are two passionate founders from Kolkata. We have the recipes, the skill, and the vision, but we need partners who believe in the power of authentic food to bring us to the global stage.
              </p>

              <div className="bg-white/10 border border-white/20 p-6 rounded-2xl mb-10">
                <p className="text-amber-200 font-bold mb-2 uppercase tracking-widest text-xs">A Note from the Founders</p>
                <p className="text-sm leading-relaxed text-red-50">
                  "As we are just starting, we don't yet have the funds to fly to the US ourselves. We invite you to experience our cooking first—either by flying us to your office or by visiting us in our city."
                </p>
                <a 
                  href="mailto:khanasrik12@gmail.com" 
                  className="mt-4 inline-flex items-center gap-2 text-white font-bold hover:text-amber-400 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  khanasrik12@gmail.com
                </a>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-amber-500 flex-shrink-0 flex items-center justify-center text-white text-sm">✈️</div>
                  <div>
                    <h4 className="font-bold text-lg">Sponsor Our Visit</h4>
                    <p className="text-red-200">Fly us to your US headquarters. We will bring our expertise and spices to conduct a full-scale tasting event for your team.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-amber-500 flex-shrink-0 flex items-center justify-center text-white text-sm">🏛️</div>
                  <div>
                    <h4 className="font-bold text-lg">Visit Our Home in Kolkata</h4>
                    <p className="text-red-200">Send at least 3 people from your company to Kolkata. We will host you at our home and serve you our best dishes. If you love them, we can finalize our funding and setup.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-amber-500 flex-shrink-0 flex items-center justify-center text-white text-sm">🤝</div>
                  <div>
                    <h4 className="font-bold text-lg">Finalize & Fund</h4>
                    <p className="text-red-200">Once the quality is proven, we work together to secure funding and build your dedicated corporate Bengali canteen.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white text-stone-900 p-8 rounded-3xl shadow-xl">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Inquiry Prepared!</h3>
                  <p className="text-stone-500">Your email client has been opened. Please hit 'Send' in your email app to notify us. We'll get back to you immediately!</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-red-900 font-bold hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-6">Partnership Inquiry</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Company Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none transition-all" 
                        placeholder="Global Tech Inc."
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase mb-1">HQ Location</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none transition-all" 
                        placeholder="San Francisco, CA"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Proposed Path</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none appearance-none bg-stone-50 transition-all cursor-pointer"
                        value={formData.interest}
                        onChange={(e) => setFormData({...formData, interest: e.target.value})}
                      >
                        <option>We fly you to USA</option>
                        <option>We send a team (3+) to Kolkata</option>
                        <option>General Funding Inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Message</label>
                      <textarea 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none h-24 transition-all" 
                        placeholder="Let's talk about the next steps..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      ></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-red-900 text-white rounded-xl font-bold text-lg hover:bg-red-800 transition-all shadow-lg shadow-red-900/20 active:scale-95">
                      Email the Founders
                    </button>
                    <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest mt-2">
                      Submitting opens your email app to ensure direct contact
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnership;
