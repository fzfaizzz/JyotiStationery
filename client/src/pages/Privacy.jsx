import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, ScrollText, CheckCircle2 } from 'lucide-react';

const Privacy = () => {
  const sections = [
    { 
      id: 'privacy', 
      title: 'Our Privacy Policy', 
      icon: <Eye className="w-5 h-5" />,
      content: [
        { q: 'What Data We Collect?', a: 'We collect your name, email, billing/shipping address, and order history to provide a seamless shopping experience and customer support.' },
        { q: 'How We Use Your Info?', a: 'Your data is used to process transactions, manage your account, and with your permission, send you updates on new stationery collections.' },
        { q: 'Do We Share Information?', a: 'We do NOT sell or rent your personal information. Data is only shared with trusted logistics partners to facilitate your delivery.' }
      ]
    },
    { 
      id: 'terms', 
      title: 'Terms of Service', 
      icon: <ScrollText className="w-5 h-5" />,
      content: [
        { q: 'Product Usage', a: 'Products sold by Jyoti Stationers are intended for personal or business use. Resale without authorization is prohibited.' },
        { q: 'Payment & Pricing', a: 'Pricing is subject to change without notice. All payments must be received in full before the order dispatch.' },
        { q: 'Limitation of Liability', a: 'Jyoti Stationers is not liable for any indirect or consequential loss arising from the use of our tools.' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-body">
            
      <main className="pt-20">
        <section className="py-24 px-6 bg-white border-b border-slate-100">
           <div className="max-w-4xl mx-auto text-center">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4 block"
              >
                Legal Compliance
              </motion.span>
              <h1 className="text-4xl md:text-7xl font-black text-slate-900 font-headline uppercase tracking-tighter italic leading-none mb-8">
                Privacy & <span className="text-primary not-italic tracking-normal">Terms</span>
              </h1>
              <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Your trust is our most valuable asset. We are committed to protecting your personal identity and providing a transparent shopping experience.
              </p>
           </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-20">
           <div className="grid lg:grid-cols-3 gap-16">
              {/* Sidebar Info */}
              <div className="space-y-8">
                 <div className="p-8 bg-slate-900 rounded-3xl text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-2xl transition-all group-hover:scale-150 group-hover:bg-primary/30"></div>
                    <Lock className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-xl font-black font-headline uppercase italic leading-none mb-4">Encryption Secured</h3>
                    <p className="text-slate-400 text-xs">All payment transactions are encrypted using industry-standard SSL technology to ensure full financial safety.</p>
                 </div>

                 <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
                    <ShieldCheck className="w-8 h-8 text-primary mb-4" />
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-3 italic">Data Sovereignty</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">You have the right to request a copy of your personal data or request deletion by contacting our hub support.</p>
                 </div>

                 <div className="flex flex-col gap-3">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Direct Contact</h5>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3">
                       <CheckCircle2 className="w-4 h-4 text-primary" />
                       <span className="text-xs font-bold text-slate-700">legal@jyotistationers.com</span>
                    </div>
                 </div>
              </div>

              {/* Policy Body */}
              <div className="lg:col-span-2 space-y-20">
                 {sections.map((section, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                       <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-slate-50">
                             {section.icon}
                          </div>
                          <h2 className="text-2xl font-black text-slate-900 font-headline uppercase italic tracking-tighter">{section.title}</h2>
                       </div>

                       <div className="space-y-12 pl-4 border-l-2 border-slate-100 ml-6">
                          {section.content.map((item, i) => (
                             <div key={i} className="relative">
                                <div className="absolute -left-[23px] top-1.5 w-3 h-3 bg-white border-2 border-slate-100 rounded-full"></div>
                                <h4 className="font-black text-slate-900 text-xs uppercase tracking-[0.2em] mb-3">{item.q}</h4>
                                <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">{item.a}</p>
                             </div>
                          ))}
                       </div>
                    </motion.div>
                 ))}

                 <div className="bg-primary/5 border border-primary/10 rounded-3xl p-10 text-center">
                    <p className="text-xs font-bold text-primary mb-2 uppercase tracking-widest">Effective Date</p>
                    <p className="text-2xl font-black text-primary font-headline uppercase leading-none italic">January 01, 2024</p>
                    <p className="text-slate-400 text-[10px] mt-4 max-w-sm mx-auto uppercase tracking-tighter">JYOTI STATIONERS reserves the right to modify these terms. We recommend checking back regularly for any system updates.</p>
                 </div>
              </div>
           </div>
        </div>
      </main>

          </div>
  );
};

export default Privacy;
