import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
            
      <main className="max-w-screen-2xl mx-auto px-6 py-24 flex flex-col gap-32">
        {/* Hero Story Section */}
        <header className="relative flex flex-col items-center text-center max-w-4xl mx-auto group">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] group-hover:bg-primary/20 transition-colors duration-1000"></div>
          <span className="relative z-10 inline-block px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black tracking-[0.3em] uppercase mb-8 shadow-xl shadow-slate-900/10">
             Established 1995
          </span>
          <h1 className="relative z-10 text-6xl md:text-8xl font-headline font-black text-blue-900 uppercase tracking-tighter mb-10 italic leading-[0.9]">
             The Legacy of <br />
             <span className="text-primary not-italic tracking-normal">Jyoti Stationers</span>
          </h1>
          <p className="relative z-10 text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl">
            From humble beginnings to a premier architectural hub for creative tools. We don't just sell stationery; we curate the medium for your next breakthrough.
          </p>
        </header>

        {/* Core Pillars - Bento Style */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-10 bg-white rounded-4xl shadow-sm border border-slate-50 flex flex-col gap-6 hover:shadow-2xl hover:-translate-y-2 transition-all group overflow-hidden relative">
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-900 shadow-sm border border-slate-100 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
               <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>history_edu</span>
            </div>
            <div>
              <h3 className="text-xl font-headline font-black text-blue-900 uppercase tracking-tighter mb-3 italic">Heritage</h3>
              <p className="text-[13px] text-slate-500 font-medium leading-relaxed">
                Decades of serving the intellectual community. Our deep-rooted commitment to quality has made us the trusted partner for generations of visionaries.
              </p>
            </div>
          </div>

          <div className="p-10 bg-blue-900 rounded-4xl shadow-xl text-white flex flex-col gap-6 hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-sm border border-white/20 group-hover:bg-white group-hover:text-blue-900 transition-all transform group-hover:-rotate-6">
               <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>rocket_launch</span>
            </div>
            <div>
              <h3 className="text-xl font-headline font-black uppercase tracking-tighter mb-3 italic">Innovation</h3>
              <p className="text-[13px] text-blue-50/80 font-medium leading-relaxed">
                Constantly evolving with the modern workspace. We scout the globe for tools that redefine precision, ergonomics, and aesthetic excellence.
              </p>
            </div>
          </div>

          <div className="p-10 bg-white rounded-4xl shadow-sm border border-slate-50 flex flex-col gap-6 hover:shadow-2xl hover:-translate-y-2 transition-all group overflow-hidden relative">
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl group-hover:bg-tertiary/10 transition-colors"></div>
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-tertiary shadow-sm border border-slate-100 group-hover:bg-tertiary group-hover:text-white transition-all transform group-hover:rotate-3">
               <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>group_work</span>
            </div>
            <div>
              <h3 className="text-xl font-headline font-black text-blue-900 uppercase tracking-tighter mb-3 italic">Community</h3>
              <p className="text-[13px] text-slate-500 font-medium leading-relaxed">
                More than a retailer, we are a hub for collaboration. We foster growth through curated experiences, expert workshops, and shared creative passion.
              </p>
            </div>
          </div>
        </section>

        {/* Signature Statement */}
        <section className="relative py-24 px-12 md:px-24 bg-surface-container rounded-[4rem] overflow-hidden flex flex-col md:flex-row items-center gap-20 group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/5 to-transparent"></div>
          <div className="relative z-10 flex-1">
            <div className="w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center shadow-lg mb-10 group-hover:scale-110 transition-transform">
               <span className="material-symbols-outlined text-3xl font-black">format_quote</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-black text-blue-900 leading-[1.1] mb-10 uppercase tracking-tighter">
               "Empowering the architect of ideas through timeless tools and premium craftsmanship."
            </h2>
            <div className="flex items-center gap-6">
               <div className="w-12 h-[2px] bg-primary"></div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">The Jyoti Signature</span>
            </div>
          </div>
          <div className="relative z-10 flex-1 flex justify-center">
             <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-blue-900/10 rounded-full animate-pulse blur-2xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-950 rounded-[4rem] shadow-2xl transform rotate-6 scale-95 opacity-20 transition-transform group-hover:rotate-12"></div>
                <div className="absolute inset-0 bg-white rounded-[4rem] shadow-sm border border-slate-100 flex items-center justify-center transform -rotate-3 transition-transform group-hover:-rotate-6">
                   <span className="material-symbols-outlined text-[120px] md:text-[180px] text-blue-900/10 select-none">architecture</span>
                   <span className="absolute inset-0 flex items-center justify-center font-headline font-black text-blue-900 text-6xl select-none opacity-5">JYOTI</span>
                </div>
             </div>
          </div>
        </section>
      </main>

          </div>
  );
};

export default About;
