import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, ShieldCheck, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Returns = () => {
  const policies = [
    { 
      title: '7-Day Return Policy', 
      desc: 'All unused stationery products can be returned within 7 days of delivery for a full refund or exchange.',
      icon: <RotateCcw className="w-5 h-5" />
    },
    { 
      title: 'Original Packaging', 
      desc: 'To be eligible for a return, your item must be in the same condition that you received it, with original packaging.',
      icon: <ShieldCheck className="w-5 h-5" />
    },
    { 
      title: 'Refund Process', 
      desc: 'Once inspected, your refund will be processed and credited to your original payment method within 5-7 business days.',
      icon: <CheckCircle2 className="w-5 h-5" />
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-body transition-colors">
            
      <main className="pt-20">
        <section className="py-24 px-6 bg-white border-b border-slate-100">
           <div className="max-w-4xl mx-auto text-center">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4 block"
              >
                Customer Protection
              </motion.span>
              <h1 className="text-4xl md:text-7xl font-black text-slate-900 font-headline uppercase tracking-tighter italic leading-none mb-8">
                Return & <span className="text-primary not-italic tracking-normal">Exchange</span>
              </h1>
              <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                We take pride in the quality of our tools. If you are not completely satisfied with your purchase, we’ve made the return process effortless.
              </p>
           </div>
        </section>

        <div className="max-w-7xl mx-auto px-3 md:px-6 py-12 md:py-20 pb-24 lg:pb-20">
          <div className="grid lg:grid-cols-3 gap-8 mb-24">
             {policies.map((policy, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 hover:scale-[1.02] transition-all group"
                >
                   <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      {policy.icon}
                   </div>
                   <h3 className="text-lg font-black text-slate-900 font-headline uppercase leading-none mb-3 italic tracking-tight">{policy.title}</h3>
                   <p className="text-sm text-slate-500 leading-relaxed">{policy.desc}</p>
                </motion.div>
             ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
             <div className="space-y-10">
                <div>
                   <h2 className="text-2xl font-black text-slate-900 font-headline uppercase italic tracking-tighter mb-4">Step-by-Step Return Guide</h2>
                   <p className="text-slate-500 text-sm mb-8">Follow these simple steps to process your return successfully.</p>
                </div>

                <div className="space-y-6">
                   {[
                     { step: '01', title: 'Initiate Request', desc: 'Contact our support team or use the "Return" button in your Order History terminal.' },
                     { step: '02', title: 'Package the Item', desc: 'Secure the items in their original packaging and include the original invoice copy.' },
                     { step: '03', title: 'Pickup or Shipped', desc: 'Our logistics partner will collect the item, or you can ship it to our Knowledge Hub Hub.' },
                     { step: '04', title: 'Inspection & Refund', desc: 'Once the quality check is passed, we release your refund credits immediately.' }
                   ].map((step, i) => (
                      <div key={i} className="flex gap-6">
                         <div className="text-2xl font-black text-primary/20 font-headline italic leading-none">{step.step}</div>
                         <div>
                            <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-1">{step.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">{step.step === '01' ? <span>(Required) {step.desc}</span> : step.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>

                <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all text-[10px] uppercase tracking-widest">
                   Contact Support <ArrowRight className="w-4 h-4" />
                </Link>
             </div>

             <div className="bg-slate-900 rounded-4xl p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
                <HelpCircle className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-3xl font-black font-headline uppercase leading-none italic mb-4">Non-Returnable <br/> Items</h3>
                <ul className="space-y-4 text-slate-400 text-sm mb-10">
                   <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Custom Branded Products</li>
                   <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Opened Ink & Refill Cartridges</li>
                   <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Bulk Institutional Orders (Case-by-case)</li>
                   <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Sale or Clearance Items</li>
                </ul>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                   <p className="text-[10px] font-black uppercase text-primary tracking-widest mb-1">Expert Assistance</p>
                   <p className="text-xs text-slate-300">Unsure if your order is eligible? Chat with us now.</p>
                </div>
             </div>
          </div>
        </div>
      </main>

          </div>
  );
};

export default Returns;
