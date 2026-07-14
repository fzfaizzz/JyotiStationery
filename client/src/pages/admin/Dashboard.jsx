import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../services/supabaseClient';
import { analyticsService } from '../../services/analyticsService';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  TrendingUp, 
  Package, 
  AlertTriangle, 
  Clock, 
  Zap,
  ChevronRight,
  RefreshCw
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    lowStockItems: 0,
    activeCustomers: 0,
    totalRevenue: 0
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [quickAdd, setQuickAdd] = useState({ name: '', price: '', category: 'Notebooks' });

  useEffect(() => {
    fetchDashboardData();

    // 📡 REAL-TIME SUBSCRIPTION ENGINE
    const ordersChannel = supabase
      .channel('public:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
        console.log('🔔 Real-time Order Change:', payload);
        fetchDashboardData(false); // Refresh silently
        if (payload.eventType === 'INSERT') {
          toast.success('New Order Received Live!', { icon: '🛍️' });
        }
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') setIsLive(true);
      });

    const productsChannel = supabase
      .channel('public:products')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        fetchDashboardData(false);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(ordersChannel);
      supabase.removeChannel(productsChannel);
    };
  }, []);

  const fetchDashboardData = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      // Fetch all analytics data in parallel
      const dashStats = await analyticsService.getDashboardStats();

      if (dashStats) {
        setStats({
          totalProducts: dashStats.totalProducts || 0,
          totalOrders: dashStats.totalOrders || 0,
          lowStockItems: dashStats.lowStockItems || 0,
          totalRevenue: dashStats.totalRevenue || 0,
          activeCustomers: 0
        });
        setProducts(Array.isArray(dashStats.recentProducts) ? dashStats.recentProducts : []);
      }

      // Chart data available for future visualization
      // setCategoryStats(categories);
      // setOrderStats(orders);
      // setTopProducts(topProds);

      // Fetch customer count separately
      const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      setStats(prev => ({ ...prev, activeCustomers: userCount || 0 }));
    } catch (error) {
      console.error('Dashboard Error:', error.message);
      toast.error('Failed to sync management data');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!quickAdd.name || quickAdd.name.length < 3) {
      toast.error('Product name must be at least 3 characters.');
      return;
    }
    if (!quickAdd.price || parseFloat(quickAdd.price) <= 0) {
      toast.error('Please enter a valid price.');
      return;
    }
    
    try {
      const { error } = await supabase.from('products').insert({
        name: quickAdd.name,
        price: parseFloat(quickAdd.price),
        category: quickAdd.category,
        stock: 50 // Default for quick add
      });

      if (error) throw error;
      
      toast.success(`${quickAdd.name} added to catalog!`);
      setQuickAdd({ name: '', price: '', category: 'Notebooks' });
      fetchDashboardData();
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error('Failed to add product');
    }
  };

  const summaryCards = [
    { name: 'Total Orders', value: stats.totalOrders.toLocaleString(), icon: <Activity size={20} />, iconBg: 'bg-blue-50 text-blue-700', trend: 'Global Feed', trendColor: 'text-blue-600' },
    { name: 'Stock Health', value: stats.lowStockItems, icon: <AlertTriangle size={20} />, iconBg: 'bg-amber-50 text-amber-600', trend: `${stats.lowStockItems} low items`, trendColor: 'text-amber-600' },
    { name: 'Gross Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: <TrendingUp size={20} />, iconBg: 'bg-emerald-50 text-emerald-600', trend: 'Live Growth', trendColor: 'text-emerald-600' },
    { name: 'Total Products', value: stats.totalProducts, icon: <Package size={20} />, iconBg: 'bg-slate-50 text-slate-700', trend: 'Active Items', trendColor: 'text-slate-500' },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col min-h-full w-full max-w-full overflow-hidden">
        <header className="bg-slate-50/80 backdrop-blur-md sticky top-0 z-30 shadow-sm">
          <div className="flex justify-between items-center px-6 py-3 w-full max-w-screen-2xl mx-auto">
            <div className="flex items-center gap-4">
               {/* Dashboard Title Removed */}
            </div>
            <div className="flex items-center gap-4">
              {/* Initials Removed */}
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 space-y-8 max-w-screen-2xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="px-1"
            >
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl md:text-4xl font-black font-headline text-on-surface tracking-tighter uppercase italic leading-none">Admin Overview</h2>
                {isLive && (
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full animate-pulse">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest">Live Sync</span>
                  </div>
                )}
              </div>
              <p className="text-[10px] md:text-xs font-bold text-on-surface-variant uppercase tracking-[0.3em] opacity-40">Store Management • JYOTI STATIONERS</p>
            </motion.div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => fetchDashboardData()} 
                className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-primary hover:border-primary/20 transition-all shadow-sm active:rotate-180 duration-500"
              >
                <RefreshCw size={18} />
              </button>
              <Link to="/admin/products" className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-linear-to-br from-primary to-blue-800 text-on-primary text-[10px] uppercase tracking-[0.2em] font-black rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all">
                <Zap size={16} fill="white" />
                <span>New Entry</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {summaryCards.map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50 flex flex-col gap-6 hover:shadow-2xl hover:shadow-blue-900/5 transition-all group relative overflow-hidden"
              >
                {/* Visual Accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-10 rounded-full -mr-8 -mt-8 ${card.iconBg}`}></div>
                
                <div className="flex justify-between items-start relative z-10">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-2xl ${card.iconBg} shadow-inner transition-transform group-hover:scale-110 duration-500`}>
                    {card.icon}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`${card.trendColor} font-black text-[9px] uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-lg`}>{card.trend}</span>
                    {idx === 2 && <div className="h-1 w-12 bg-emerald-100 rounded-full overflow-hidden"><motion.div animate={{ x: [0, 48, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="h-full w-4 bg-emerald-500 rounded-full" /></div>}
                  </div>
                </div>
                <div className="relative z-10">
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.25em] mb-1.5 opacity-60">{card.name}</p>
                  <h3 className="text-3xl font-headline font-black tracking-tighter text-blue-950 italic">{card.value || 0}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="xl:col-span-8 bg-white rounded-[40px] shadow-sm border border-slate-50 overflow-hidden flex flex-col"
            >
              <div className="p-6 md:p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="font-black text-lg font-headline tracking-tighter uppercase italic">Storage Status</h4>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Live stock updates</p>
                  </div>
                </div>
                <Link to="/admin/products" className="group flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:gap-3 transition-all">
                  Global Catalog 
                  <ChevronRight size={14} />
                </Link>
              </div>
              <div className="overflow-x-auto w-full custom-scrollbar">
                <table className="w-full min-w-[700px] text-left">
                  <thead className="bg-slate-50/30 text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-slate-400 font-black">
                    <tr>
                      <th className="px-8 py-6">Product Name</th>
                      <th className="px-8 py-6">Category</th>
                      <th className="px-8 py-6 text-center">Price</th>
                      <th className="px-8 py-6">Stock Status</th>
                      <th className="px-8 py-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    <AnimatePresence mode="popLayout">
                      {products.length > 0 ? products.map((p, pIdx) => (
                        <motion.tr 
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          key={p.id} 
                          className="hover:bg-slate-50/80 transition-colors group"
                        >
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-2xl p-1 overflow-hidden flex items-center justify-center border border-slate-100 group-hover:border-primary/20 transition-all shadow-sm">
                                <img alt={p.name} className="w-full h-full object-contain mix-blend-multiply" src={p.image_url || 'https://via.placeholder.com/150'} />
                              </div>
                              <div className="max-w-40">
                                <p className="text-xs font-black text-on-surface uppercase tracking-tight truncate leading-tight group-hover:text-primary transition-all">{p.name || 'Unnamed Product'}</p>
                                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ID: {p.id.slice(0,8)}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest group-hover:bg-primary/5 group-hover:text-primary transition-all">{p.category || 'General'}</span>
                          </td>
                          <td className="px-8 py-5 text-center font-black text-xs text-blue-950 italic">₹{(p.price || 0).toLocaleString()}</td>
                          <td className="px-8 py-5">
                            <div className="flex flex-col gap-1 w-24">
                              <div className="flex justify-between items-center px-0.5">
                                <span className={`text-[9px] font-black uppercase tracking-widest ${(p.stock || 0) < 10 ? 'text-rose-600' : 'text-slate-400'}`}>{p.stock || 0} left</span>
                                <span className="text-[8px] font-bold text-slate-300">Resupply</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${Math.min((p.stock / 50) * 100, 100)}%` }}
                                  className={`h-full rounded-full ${p.stock < 10 ? 'bg-rose-500' : 'bg-primary'}`} 
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <Link to={`/admin/products`} className="inline-flex items-center p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">
                              <ChevronRight size={18} />
                            </Link>
                          </td>
                        </motion.tr>
                      )) : (
                        <tr>
                          <td colSpan="5" className="px-8 py-20 text-center">
                            <div className="flex flex-col items-center gap-3 opacity-20">
                              <Package size={48} strokeWidth={1} />
                              <p className="text-[10px] font-black uppercase tracking-[0.3em]">No operational data detected</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="xl:col-span-4 space-y-8"
            >
              {/* Quick Entry Box */}
              <div className="bg-white rounded-[40px] shadow-2xl shadow-blue-900/5 border border-slate-50 flex flex-col p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="font-black text-lg font-headline tracking-tighter uppercase italic leading-none">Express Intake</h4>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Rapid asset registration</p>
                  </div>
                </div>
                
                <form className="space-y-6" onSubmit={handleQuickAdd}>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 pl-1">Name</label>
                    <input 
                      className="w-full bg-slate-50 border border-transparent rounded-[20px] px-5 py-4 text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all placeholder:text-slate-300 shadow-inner" 
                      placeholder="e.g. JYOTI MASTER PEN" 
                      type="text"
                      value={quickAdd.name}
                      onChange={(e) => setQuickAdd({...quickAdd, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 pl-1">Category</label>
                      <div className="relative">
                        <select 
                          className="w-full bg-slate-50 border border-transparent rounded-[20px] px-5 py-4 text-[10px] font-black focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all appearance-none cursor-pointer shadow-inner uppercase tracking-wider"
                          value={quickAdd.category}
                          onChange={(e) => setQuickAdd({...quickAdd, category: e.target.value})}
                        >
                          <option>Notebooks</option>
                          <option>Pens</option>
                          <option>Office</option>
                          <option>Books</option>
                          <option>School Kits</option>
                        </select>
                        <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" size={14} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 pl-1">Item Price</label>
                      <div className="relative">
                        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">₹</span>
                        <input 
                          className="w-full bg-slate-50 border border-transparent rounded-[20px] pl-8 pr-5 py-4 text-xs font-black focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all italic shadow-inner" 
                          placeholder="0.00" 
                          type="number" 
                          value={quickAdd.price}
                          onChange={(e) => setQuickAdd({...quickAdd, price: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-linear-to-br from-primary to-blue-900 text-on-primary text-[10px] font-black uppercase tracking-[0.4em] rounded-[22px] shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all mt-4 flex items-center justify-center gap-2 group" type="submit">
                    Add Product
                    <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ChevronRight size={10} strokeWidth={4} />
                    </div>
                  </button>
                </form>
              </div>

              {/* Status Ticker */}
              <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary blur-3xl opacity-20 -mr-16 -mt-16"></div>
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <Clock className="text-primary" size={20} />
                  <h4 className="font-black text-sm uppercase tracking-widest">System Status</h4>
                </div>
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Connection Status</span>
                    <span className="text-[10px] font-black uppercase text-emerald-400 flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                      Connected
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Last Refreshed</span>
                    <span className="text-[10px] font-black uppercase text-white/80">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
  );
};

export default Dashboard;
