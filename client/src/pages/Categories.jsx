import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
    { name: 'Books', icon: 'menu_book', desc: 'Curated library of classic and contemporary literature.', count: 124 },
    { name: 'Notebooks', icon: 'book', desc: 'Premium acid-free journals and executive planners.', count: 98 },
    { name: 'Pens', icon: 'edit', desc: 'Precision writing instruments for the modern thinker.', count: 86 },
    { name: 'Office Supplies', icon: 'briefcase', desc: 'Architectural desk essentials and workspace organization.', count: 42 },
    { name: 'Art Supplies', icon: 'palette', desc: 'Professional grade mediums for creative expression.', count: 24 },
    { name: 'School Kits', icon: 'backpack', desc: 'Essential academic equipment for elite scholars.', count: 18 }
  ];

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <Navbar />
      
      <main className="max-w-screen-2xl mx-auto px-6 py-24">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-lg text-[10px] font-black tracking-[0.2em] uppercase mb-4">
               Catalogue Explorer
            </span>
             <h1 className="text-5xl md:text-7xl font-headline font-black text-blue-900 uppercase tracking-tighter italic leading-none mb-6">
                Curated <br />
                <span className="not-italic text-primary">Product Hub</span>
             </h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              Navigate through our architecturally curated collections. Each category represents a specific medium for your creative and professional workflow.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl border border-slate-100">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-900 shadow-sm">
                <span className="material-symbols-outlined font-black">inventory_2</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total SKU's</span>
                <span className="text-xl font-headline font-black text-blue-900">248 Units</span>
             </div>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link 
              to={`/shop?category=${cat.name}`} 
              key={cat.name} 
              className="group p-12 bg-white rounded-[3rem] shadow-sm border border-slate-50 flex flex-col gap-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden relative ambient-shadow"
            >
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors animate-pulse"></div>
              
              <div className="relative z-10 w-20 h-20 bg-slate-50 rounded-[1.75rem] flex items-center justify-center text-blue-900 shadow-sm border border-slate-100 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                 <span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>{cat.icon}</span>
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-headline font-black text-blue-900 uppercase tracking-tighter group-hover:text-primary transition-colors">{cat.name}</h3>
                  <span className="text-[10px] font-black text-slate-300 group-hover:text-primary/50 transition-colors">{cat.count} SKUS</span>
                </div>
                <p className="text-sm text-slate-500 font-medium leading-relaxed mb-10">{cat.desc}</p>
                <div className="flex items-center gap-3 text-primary font-black uppercase text-[10px] tracking-[0.3em] group/btn">
                   Explore Hub 
                   <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-2 transition-transform">arrow_forward</span> 
                </div>
              </div>
            </Link>
          ))}
        </section>

        {/* Bulk Order CTA */}
        <div className="mt-24 p-12 md:p-20 bg-blue-950 rounded-[4rem] text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-12 group shadow-[0_48px_96px_-24px_rgba(0,40,142,0.3)]">
           <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
           <div className="relative z-10 flex-1 flex flex-col items-center md:items-start text-center md:text-left">
              <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black tracking-[0.4em] uppercase mb-8 border border-white/20">
                 Institutional Hub
              </span>
              <h2 className="text-4xl md:text-6xl font-headline font-black mb-8 leading-tight italic uppercase tracking-tighter"> 
                 Scale Your <br />
                 <span className="not-italic text-primary-fixed">Corporate Identity</span>
              </h2>
              <p className="text-lg text-blue-50/60 font-medium mb-12 max-w-sm">
                 Architecting bulk solutions for premium workspace environments and academic excellence.
              </p>
              <button className="px-10 py-5 bg-white text-blue-950 font-black rounded-2xl flex items-center gap-3 hover:shadow-2xl hover:scale-105 transition-all group/cta text-xs uppercase tracking-[0.2em]">
                 Request Quotation
                 <span className="material-symbols-outlined text-sm font-bold group-hover/cta:translate-x-1 transition-transform">send</span>
              </button>
           </div>
           <div className="relative z-10 flex-1 flex justify-center">
              <div className="relative w-72 h-72 md:w-[480px] md:h-[480px]">
                 <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse blur-[100px]"></div>
                 <span className="material-symbols-outlined text-[200px] md:text-[320px] text-white/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none group-hover:scale-110 transition-transform duration-1000">business_center</span>
              </div>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Categories;
