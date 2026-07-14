import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, GraduationCap, CheckCircle2, Send } from 'lucide-react';
import { toast } from 'react-hot-toast';

const BulkOrders = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    type: 'Corporate',
    quantity: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Your quote request has been sent! Our team will contact you within 24 hours.');
    setFormData({ name: '', email: '', organization: '', type: 'Corporate', quantity: '', message: '' });
  };

  const benefits = [
    { icon: <Building2 className="w-6 h-6" />, title: 'Corporate Solutions', desc: 'Customized stationery kits for offices and business events.' },
    { icon: <GraduationCap className="w-6 h-6" />, title: 'Institutional Supply', desc: 'Bulk supply for schools, colleges, and educational centers.' },
    { icon: <Briefcase className="w-6 h-6" />, title: 'Wholesale Pricing', desc: 'Competitive tiered pricing based on order volume.' },
    { icon: <CheckCircle2 className="w-6 h-6" />, title: 'Quality Assurance', desc: 'Every item is inspected for quality before bulk dispatch.' }
  ];

  return (
    <div className="min-h-screen bg-white font-body selection:bg-primary/10">
            
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-slate-50 py-20 px-6 border-b border-slate-100">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4 block"
            >
              Institutional & Corporate
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-4xl md:text-6xl font-black text-slate-900 font-headline uppercase tracking-tighter mb-6 leading-none"
            >
              Bulk Orders & <br/> <span className="text-primary italic text-3xl md:text-5xl">Wholesale Solutions</span>
            </motion.h1>
            <p className="text-slate-500 max-w-2xl mx-auto text-base">
              Whether you are a school, a corporate office, or a retail partner, we provide high-quality stationery tools with nationwide logistics and wholesale pricing.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-20">
          {/* Benefits Grid */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-black text-slate-900 font-headline uppercase mb-8">Why Partner With Us?</h2>
              <div className="grid sm:grid-cols-2 gap-8">
                {benefits.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="p-6 bg-slate-50 rounded-3xl border border-slate-100 transition-all"
                  >
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-4 border border-slate-50">
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm mb-2 uppercase">{item.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-primary p-8 rounded-3xl text-white relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors"></div>
              <h3 className="text-xl font-black font-headline uppercase mb-2">Custom Branding</h3>
              <p className="text-white/80 text-sm mb-6">We offer custom printing and branding for diaries, pens, and desk organizers for corporate gifting.</p>
              <button className="px-6 py-2 bg-white text-primary rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors cursor-pointer">Inquire Now</button>
            </div>
          </div>

          {/* Quote Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-4xl border border-slate-100 p-10 shadow-2xl shadow-slate-200/50"
          >
            <h2 className="text-xl font-black text-slate-900 font-headline uppercase mb-6">Request A Wholesale Quote</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/10 outline-none text-sm font-bold text-slate-900"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/10 outline-none text-sm font-bold text-slate-900"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                 </div>
              </div>

              <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Organization Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/10 outline-none text-sm font-bold text-slate-900"
                    value={formData.organization}
                    onChange={(e) => setFormData({...formData, organization: e.target.value})}
                  />
              </div>

              <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Entity Type</label>
                    <select 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/10 outline-none text-sm font-bold text-slate-900 appearance-none"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option>Corporate</option>
                      <option>School/College</option>
                      <option>Retail Seller</option>
                      <option>Government Office</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Est. Quantity</label>
                    <input 
                      required
                      type="number" 
                      placeholder="e.g. 500"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/10 outline-none text-sm font-bold text-slate-900"
                      value={formData.quantity}
                      onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    />
                  </div>
              </div>

              <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Requirements Detail</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary/10 outline-none text-sm font-bold text-slate-900 resize-none"
                    placeholder="Tell us what you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group/btn cursor-pointer"
              >
                <span className="text-xs uppercase tracking-widest font-black">Submit Quote Request</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </main>

          </div>
  );
};

export default BulkOrders;
