import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Map, Clock, ShieldCheck, ChevronRight, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Shipping = () => {
  const regions = [
    { name: 'Local (Delhi/NCR)', time: '1-2 Days', rate: '₹40' },
    { name: 'Metro Cities', time: '3-5 Days', rate: '₹80' },
    { name: 'Rest of India', time: '5-7 Days', rate: '₹120' },
    { name: 'International', time: '10-15 Days', rate: 'Contact Us' }
  ];

  const shippingFaqs = [
    { 
      q: 'Do you offer free shipping?', 
      a: 'Yes, we offer free standard shipping on all orders above ₹999 within India.' 
    },
    { 
      q: 'How can I track my package?', 
      a: 'Once your order is dispatched, an automated tracking link will be sent to your registered email and mobile number.' 
    },
    { 
      q: 'Can I change my delivery address?', 
      a: 'Address changes are only possible within 2 hours of placing the order. Contact our support team immediately.' 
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
                Logistics & Delivery
              </motion.span>
              <h1 className="text-4xl md:text-7xl font-black text-slate-900 font-headline uppercase tracking-tighter italic leading-none mb-8">
                Shipping <span className="text-primary not-italic tracking-normal">Logistics</span>
              </h1>
              <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                From Delhi to the farthest corners of the world, we ensure your tools reach you with precision, safety, and speed.
              </p>
           </div>
        </section>

        <div className="max-w-7xl mx-auto px-3 md:px-6 py-12 md:py-20 pb-24 lg:pb-20">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Delivery Tiers */}
            <div className="space-y-12">
               <div>
                  <h2 className="text-2xl font-black text-slate-900 font-headline uppercase italic tracking-tighter mb-6">Delivery Tiers</h2>
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
                     {regions.map((region, idx) => (
                        <div 
                          key={idx} 
                          className={`flex items-center justify-between p-6 hover:bg-slate-50 transition-colors ${idx !== regions.length - 1 ? 'border-b border-slate-100' : ''}`}
                        >
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary border border-primary/10">
                                 <Map className="w-5 h-5" />
                              </div>
                              <div>
                                 <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest">{region.name}</h4>
                                 <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{region.time}</p>
                              </div>
                           </div>
                           <div className="text-sm font-black text-primary italic">{region.rate}</div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-8 bg-slate-900 rounded-3xl text-white">
                     <Clock className="w-8 h-8 text-primary mb-4" />
                     <h4 className="text-base font-black font-headline uppercase italic leading-none mb-2">Same-Day Dispatch</h4>
                     <p className="text-slate-400 text-xs">All orders placed before 2:00 PM (IST) are dispatched on the same business day.</p>
                  </div>
                  <div className="p-8 bg-primary rounded-3xl text-white">
                     <ShieldCheck className="w-8 h-8 text-white mb-4" />
                     <h4 className="text-base font-black font-headline uppercase italic leading-none mb-2">Insured Shipping</h4>
                     <p className="text-white/80 text-xs">Every package is insured against loss or damage during transit for your peace of mind.</p>
                  </div>
               </div>
            </div>

            {/* FAQs & Tracking */}
            <div className="flex flex-col gap-12">
               <div>
                  <h2 className="text-2xl font-black text-slate-900 font-headline uppercase italic tracking-tighter mb-6">Shipping FAQs</h2>
                  <div className="space-y-4">
                     {shippingFaqs.map((faq, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                           <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                              <ChevronRight className="w-3 h-3 text-primary" /> {faq.q}
                           </h4>
                           <p className="text-xs text-slate-500 leading-relaxed pl-5">{faq.a}</p>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="bg-linear-to-br from-primary to-blue-800 rounded-4xl p-10 text-white relative overflow-hidden shadow-2xl shadow-primary/30">
                  <PackageCheck className="absolute -bottom-10 -right-10 w-48 h-48 opacity-10 text-white" />
                  <h3 className="text-3xl font-black font-headline uppercase leading-none italic mb-4">Track Your <br/> Tools Now</h3>
                  <p className="text-white/80 text-sm mb-8 max-w-xs">Have your tracking ID ready? Direct access to our delivery partner portal.</p>
                  <Link to="/orders" className="inline-flex items-center gap-3 px-8 py-3 bg-white text-primary font-black rounded-xl text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">
                     View Orders History <Truck size={14} />
                  </Link>
               </div>
            </div>
          </div>
        </div>
      </main>

          </div>
  );
};

export default Shipping;
