import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabaseClient';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, ChevronRight, XCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error('Fetch orders failed:', err.message);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading && user) {
      fetchOrders();

      const subscription = supabase
        .channel('user_orders')
        .on('postgres_changes', { 
           event: 'UPDATE', 
           schema: 'public', 
           table: 'orders',
           filter: `user_id=eq.${user.id}`
        }, (payload) => {
           setOrders(prev => prev.map(o => o.id === payload.new.id ? payload.new : o));
           setSelectedOrder(prev => prev?.id === payload.new.id ? payload.new : prev);
        })
        .subscribe();
        
      return () => {
         supabase.removeChannel(subscription);
      };
    } else if (!user && !authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'processing': return <Truck className="w-4 h-4 text-blue-500" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Package className="w-4 h-4 text-slate-400" />;
    }
  };

  if (authLoading || loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-body">
            
      <main className="max-w-7xl mx-auto px-3 md:px-6 py-20 md:py-32 pb-24 lg:pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-3 block"
              >
                Track Your Shipment
              </motion.span>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 font-headline uppercase tracking-tighter leading-none italic">
                My <span className="text-primary not-italic">Orders</span>
              </h1>
            </div>
            {!user && (
              <Link to="/auth" className="px-6 py-3 bg-primary text-white font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-transform">Sign In to View History</Link>
            )}
        </div>

        {user ? (
          <div className="space-y-6">
            {orders.length > 0 ? (
              orders.map((order, idx) => (
                <motion.div 
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-xl shadow-slate-200/40 group hover:border-primary/20 transition-all"
                >
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-primary border border-slate-100">
                           <ShoppingBag />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Order Index</p>
                          <h3 className="font-headline font-black text-slate-900 uppercase">#{order.id.slice(-8)}</h3>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                         <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Date</p>
                            <p className="text-xs font-bold text-slate-700">{new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                         </div>
                         <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Payload</p>
                            <p className="text-xs font-black text-primary italic">₹{order.total_amount?.toLocaleString()}</p>
                         </div>
                         <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                            <div className="flex items-center gap-1.5">
                               {getStatusIcon(order.status)}
                               <span className="text-xs font-black uppercase text-slate-700">{order.status || 'Processing'}</span>
                            </div>
                         </div>
                         <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Items</p>
                            <p className="text-xs font-bold text-slate-700">{order.items?.length || 1} Products</p>
                         </div>
                      </div>

                      {/* Product Preview Gallery */}
                      {order.items && order.items.length > 0 && (
                        <div className="pt-6 border-t border-slate-50 flex flex-wrap gap-4 overflow-x-auto no-scrollbar">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-100 hover:border-primary/20 transition-all group/item">
                              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-slate-100 shrink-0">
                                <img 
                                  src={item.image_url || '/images/placeholder.png'} 
                                  alt={item.name} 
                                  className="w-full h-full object-contain group-hover/item:scale-110 transition-transform"
                                  onError={(e) => { e.target.src = '/images/placeholder.png'; }}
                                />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="text-[10px] font-black uppercase text-slate-800 truncate max-w-[140px] leading-tight mb-0.5">{item.name}</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Qty: {item.quantity}</span>
                                  <span className="text-[10px] font-black text-primary italic">₹{item.price?.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center">
                       <button
                        onClick={() => setSelectedOrder(order)}
                        className="w-full md:w-auto px-6 py-4 bg-slate-50 text-slate-900 font-black rounded-2xl border border-slate-100 flex items-center justify-center gap-3 transition-all hover:bg-primary hover:text-white hover:shadow-xl hover:shadow-primary/20 group/btn"
                       >
                          <span className="text-[10px] uppercase tracking-widest font-black">View Detail</span>
                          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="bg-white rounded-4xl border border-slate-100 p-20 text-center shadow-2xl shadow-slate-200/30">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200 mb-8 border border-slate-100">
                   <Package size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 font-headline uppercase mb-2">No History Log</h3>
                <p className="text-slate-400 text-sm max-w-xs mx-auto mb-10">Your transaction terminal is currently empty. Start building your collection today.</p>
                <Link to="/shop" className="px-10 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all text-xs uppercase tracking-[0.2em] inline-block">Explore Inventory</Link>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-4xl border border-slate-100 p-20 text-center shadow-2xl shadow-slate-200/30">
             <div className="w-16 h-16 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto text-primary mb-6 border border-blue-100">
                <span className="material-symbols-outlined text-3xl">lock</span>
             </div>
             <h3 className="text-xl font-black text-blue-900 font-headline uppercase mb-2 tracking-tighter">Identity Verification Required</h3>
             <p className="text-slate-400 text-sm mb-8">Please authorize your account to view your transaction logs and order status.</p>
             <Link to="/auth" className="px-8 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all text-[10px] uppercase tracking-[0.25em] inline-block">Access Gateway</Link>
          </div>
        )}
      </main>

      {/* Order Tracking & Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 max-h-[90vh]">
            <div className="px-6 md:px-8 py-5 md:py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
               <div>
                  <h3 className="text-lg md:text-xl font-black font-headline uppercase tracking-tighter italic">Tracking Status</h3>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Order Reference: #{selectedOrder.id.slice(-8)}</p>
               </div>
               <button onClick={() => setSelectedOrder(null)} className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center transition-colors shadow-sm">
                  <XCircle className="w-5 h-5 text-slate-400" />
               </button>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 no-scrollbar">
              
              {/* Dynamic Tracking Step UI */}
              <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100 relative mb-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 text-center">Fulfillment Lifecycle</h4>
                 
                 {selectedOrder.status === 'cancelled' ? (
                    <div className="flex flex-col items-center justify-center py-4">
                       <XCircle className="w-12 h-12 text-red-500 mb-3" />
                       <h3 className="text-xl font-black text-red-600 uppercase tracking-tighter">Order Cancelled</h3>
                       <p className="text-xs text-red-400 font-bold tracking-wide">This order will not be fulfilled.</p>
                    </div>
                 ) : (
                    <div className="relative">
                       {/* Background Bar */}
                       <div className="absolute top-1/2 left-0 w-full h-1.5 bg-slate-200 -translate-y-1/2 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-primary" 
                            initial={{ width: 0 }}
                            animate={{ 
                               width: (() => {
                                   const step = ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered'].indexOf(selectedOrder.status);
                                   if (step < 0) return '0%';
                                   if (step === 4) return '100%';
                                   return `${(step / 4) * 100}%`;
                               })() 
                            }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                       </div>
                       
                       <div className="flex justify-between relative z-10">
                          {['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered'].map((stage, idx) => {
                             const currentStepIndex = ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered'].indexOf(selectedOrder.status);
                             const isCompleted = idx <= currentStepIndex;
                             const isActive = idx === currentStepIndex;
                             
                             return (
                                <div key={stage} className="flex flex-col items-center gap-3">
                                   <motion.div 
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={{ delay: idx * 0.1 }}
                                      className={`w-4 h-4 md:w-6 md:h-6 rounded-full border-[3px] md:border-4 flex items-center justify-center transition-colors duration-500 ${
                                         isCompleted ? 'bg-primary border-primary ring-4 ring-primary/20' : 'bg-white border-slate-300'
                                      } ${isActive ? 'shadow-lg shadow-primary/50' : ''}`}
                                   />
                                   <span className={`hidden md:block absolute -bottom-8 whitespace-nowrap text-[8px] md:text-[9px] font-black uppercase tracking-widest ${
                                      isActive ? 'text-primary' : (isCompleted ? 'text-slate-600' : 'text-slate-400')
                                   }`}>
                                      {stage.replace(/_/g, ' ')}
                                   </span>
                                </div>
                             );
                          })}
                       </div>
                    </div>
                 )}
              </div>

              {/* Product Manifest */}
              <section>
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-4 flex items-center gap-2">
                   <Package className="w-4 h-4 text-primary" /> Product Manifest
                 </h4>
                 <div className="space-y-3">
                   {selectedOrder.items?.map((item, idx) => (
                     <div key={idx} className="flex justify-between items-center p-3 md:p-4 bg-white border border-slate-100 rounded-2xl group hover:border-primary/20 transition-all shadow-sm">
                       <div className="flex items-center gap-4 min-w-0">
                         <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                           <img src={item.image_url || '/images/placeholder.png'} className="w-full h-full object-contain" />
                         </div>
                         <div className="min-w-0">
                            <p className="text-[10px] md:text-[11px] font-black text-slate-800 uppercase tracking-wide truncate pr-2">{item.name}</p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest hidden md:block">Qty: {item.quantity}</p>
                         </div>
                       </div>
                       <div className="text-[11px] md:text-[13px] font-black tracking-widest shrink-0 text-right">
                         <span className="italic text-primary">₹{(item.price * item.quantity).toLocaleString()}</span>
                         <p className="text-[8px] md:hidden text-slate-400 font-bold uppercase mt-1">Qty: {item.quantity}</p>
                       </div>
                     </div>
                   ))}
                 </div>
              </section>

            </div>

            <div className="p-4 md:p-6 bg-slate-50/80 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 backdrop-blur-md">
               <div className="text-center md:text-left w-full md:w-auto">
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest hidden md:block">Total Payload Value</p>
                 <p className="text-xl md:text-2xl font-black text-slate-900 font-headline tracking-tighter italic">₹{selectedOrder.total_amount?.toLocaleString()}</p>
               </div>
               
               <Link 
                  to={`/invoice/${selectedOrder.id}`} 
                  className="w-full md:w-auto px-8 py-4 bg-linear-to-br from-primary to-blue-900 text-on-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center justify-center gap-2"
               >
                  Generate Invoice
                  <span className="material-symbols-outlined text-sm hidden md:block">receipt_long</span>
               </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Orders;
