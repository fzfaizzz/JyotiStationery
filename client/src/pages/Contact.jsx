import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message received. We will get back to you shortly!');
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  const contactInfo = [
    { 
      icon: <MapPin className="w-6 h-6" />, 
      title: 'Our Hub', 
      detail: 'Main Market, Knowledge Hub Sector 12, PIN 401107',
      sub: 'Open Mon-Sat: 10:00 AM - 8:00 PM'
    },
    { 
      icon: <Phone className="w-6 h-6" />, 
      title: 'Call Us', 
      detail: '+91 98765 43210',
      sub: 'Toll Free: 1800 123 4567'
    },
    { 
      icon: <Mail className="w-6 h-6" />, 
      title: 'Email Us', 
      detail: 'support@jyotistationers.com',
      sub: 'Response time: < 4 hours'
    }
  ];

  return (
    <div className="min-h-screen bg-white font-body">
            
      <main className="pt-20">
        {/* Header */}
        <section className="py-24 px-6 bg-slate-50 border-b border-slate-100 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-primary/5 to-transparent"></div>
           <div className="max-w-7xl mx-auto text-center relative z-10">
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4 block"
              >
                Connect With Us
              </motion.span>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 font-headline uppercase tracking-tighter mb-6 leading-none italic">
                Get In <span className="text-primary not-italic tracking-normal">Touch</span>
              </h1>
              <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Have a question about our products, an existing order, or just want to say hello? Our team of stationery experts is here to help.
              </p>
           </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-3 gap-20">
            {/* Contact Details */}
            <div className="space-y-12">
              <div className="space-y-8">
                {contactInfo.map((info, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 group"
                  >
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary border border-slate-100 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-1">{info.title}</h3>
                      <p className="font-bold text-slate-700 text-sm mb-1">{info.detail}</p>
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{info.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-10 border-t border-slate-100">
                <h3 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-6">Follow Our Journey</h3>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 bg-slate-50 rounded-xl text-slate-400 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-slate-100 cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-slate-50 rounded-xl text-slate-400 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-slate-100 cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-slate-50 rounded-xl text-slate-400 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-slate-100 cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-64 bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden relative group">
                <div className="absolute inset-0 bg-slate-200 animate-pulse group-hover:opacity-0 transition-opacity"></div>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTUon5_6l1gIiv4C-2m5FqS0-1iJ9-N5-8025_98Lp-_Bjg806U8-o59D-6238-m1-z2" 
                  alt="Map Placeholder" 
                  className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 group-hover:bg-transparent transition-colors">
                  <div className="px-4 py-2 bg-white rounded-lg shadow-xl text-[10px] font-black uppercase tracking-widest border border-slate-100">Open in Maps</div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 bg-white rounded-4xl border border-slate-100 p-10 md:p-14 shadow-2xl shadow-slate-200/40"
            >
              <h2 className="text-2xl font-black text-slate-900 font-headline uppercase mb-8">Send A Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 outline-none text-sm font-bold text-slate-900 transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 outline-none text-sm font-bold text-slate-900 transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Subject</label>
                  <select 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 outline-none text-sm font-bold text-slate-900 appearance-none transition-all"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Returns & Exchanges</option>
                    <option>Bulk Order Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Message</label>
                  <textarea 
                    rows="6"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 outline-none text-sm font-bold text-slate-900 resize-none transition-all"
                    placeholder="Tell us how we can help..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-4 group/btn"
                >
                  <span className="text-xs uppercase tracking-[0.3em] font-black">Dispatch Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </main>

          </div>
  );
};

export default Contact;
