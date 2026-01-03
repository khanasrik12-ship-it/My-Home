
import React, { useState } from 'react';

const ChefSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '',
    speciality: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Constructing the mailto link for chef applications
    const subject = `Chef Interest Registration - ${formData.name}`;
    const body = `Chef Talent Network Registration:\n\nName: ${formData.name}\nEmail: ${formData.email}\nExperience: ${formData.experience}\n\nBengali Cuisine Speciality:\n${formData.speciality}\n\nNote: Applicant understands hiring begins once a kitchen is established.`;
    
    const mailtoUrl = `mailto:khanasrik12@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open the email client
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section id="join" className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="bengal-pattern absolute inset-0 z-0 opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
              Future Opportunities
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-stone-900">Join our Chef Talent Network</h2>
            <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
              <p>
                As <span className="text-red-900 font-bold serif">My Home</span> grows, we are looking to connect with culinary masters who understand the soul of Bengali food.
              </p>
              <p className="bg-red-50 p-4 border-l-4 border-red-900 text-red-900 text-base italic">
                Note: We are not hiring immediately. Recruitment will begin once we establish our kitchen within a specific partner company.
              </p>
              <p>
                If you have professional training and deep knowledge of Bengali cuisine, register your interest now. We will maintain your profile and reach out as soon as we launch a new corporate location.
              </p>
              <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
                <p className="font-bold text-stone-800 mb-2">Registration Response</p>
                <p className="text-sm">Register your interest and we will reach out to confirm your details within <span className="text-red-800 font-bold">48 hours</span>.</p>
                <a 
                  href="mailto:khanasrik12@gmail.com" 
                  className="mt-4 inline-flex items-center gap-2 text-red-900 font-bold hover:text-amber-600 transition-colors underline"
                >
                  khanasrik12@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-stone-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Interest Registered!</h3>
                <p className="text-stone-500">Your application email has been prepared. Please click 'Send' in your email client. We will add you to our talent pool and reach out within 48 hours!</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-red-900 font-bold hover:underline"
                >
                  Edit and register again
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-8 text-stone-800">Chef Interest Form</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none transition-all" 
                        placeholder="Chef Sourav" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Email Address</label>
                      <input 
                        type="email" 
                        required 
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none transition-all" 
                        placeholder="your@email.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Years of Experience</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none transition-all" 
                      placeholder="e.g., 5+ years in professional kitchens" 
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Your Speciality (Bengali Cuisine)</label>
                    <textarea 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-red-900 outline-none transition-all h-24" 
                      placeholder="Tell us about your background and signature dishes..."
                      value={formData.speciality}
                      onChange={(e) => setFormData({...formData, speciality: e.target.value})}
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold text-lg hover:bg-stone-800 transition-all shadow-lg shadow-stone-900/20 active:scale-[0.98]">
                    Register Interest via Email
                  </button>
                  <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest mt-2">
                    Submit to notify us of your future availability
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
