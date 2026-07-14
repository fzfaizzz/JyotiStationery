import React, { useState, useEffect } from 'react';
import { analyticsService } from '../../services/analyticsService';
import { supabase } from '../../services/supabaseClient';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Package, 
  Users, 
  AlertCircle,
  Download,
  Activity,
  ArrowUpRight,
  Zap
} from 'lucide-react';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [categoryStats, setCategoryStats] = useState([]);
  const [orderStats, setOrderStats] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    fetchAnalyticsData();

    // 📡 ANALYTICS SYNC
    const channel = supabase
      .channel('analytics:sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        fetchAnalyticsData(false);
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') setIsLive(true);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchAnalyticsData = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const [dashStats, categories, orders, topProds] = await Promise.all([
        analyticsService.getDashboardStats(),
        analyticsService.getCategoryStats(),
        analyticsService.getOrderStatus(),
        analyticsService.getTopProducts()
      ]);

      setStats(dashStats);
      setCategoryStats(categories);
      setOrderStats(orders);
      setTopProducts(topProds);
      // setRevenueTrend(revenue);
    } catch (err) {
      console.error('Analytics Error:', err);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const handleExportReport = () => {
    if (!stats) return;
    
    const report = `
JYOTI STATIONERS - BUSINESS ANALYTICS REPORT
Generated: ${new Date().toLocaleString()}

=== EXECUTIVE SUMMARY ===
Total Products: ${stats.totalProducts}
Total Orders: ${stats.totalOrders}
Total Revenue: ₹${stats.totalRevenue.toLocaleString()}
Low Stock Items: ${stats.lowStockItems}
Active Customers: ${stats.activeCustomers}

=== CATEGORY BREAKDOWN ===
${categoryStats.map(c => `${c.category}: ${c.products} products (₹${c.inventory_value.toLocaleString()})`).join('\n')}

=== ORDER STATUS ===
${orderStats.map(o => `${o.status.toUpperCase()}: ${o.count} orders`).join('\n')}

=== TOP SELLING PRODUCTS ===
${topProducts.map((p, i) => `${i + 1}. ${p.name}: ${p.quantity} units sold`).join('\n')}
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    toast.success('Report exported');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
      <main className="flex-1 flex flex-col min-h-screen p-4 md:p-8 space-y-8 bg-background max-w-screen-2xl mx-auto w-full">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl md:text-4xl font-black font-headline text-on-surface tracking-tighter uppercase italic leading-none">Intelligence</h2>
              {isLive && (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
                  <span className="text-[8px] font-black text-primary/60 uppercase tracking-widest">Global IQ Sync</span>
                </div>
              )}
            </div>
            <p className="text-[10px] md:text-sm font-bold text-on-surface-variant uppercase tracking-[0.3em] opacity-40">Business BI Matrix • JYOTI STATIONERS</p>
          </motion.div>
          <button
            onClick={handleExportReport}
            className="w-full md:w-auto px-8 py-4 bg-linear-to-br from-primary to-blue-900 text-on-primary text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <Download size={16} />
            Export Operational Report
          </button>
        </header>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {[
            { label: 'Total Orders', value: stats?.totalOrders, icon: <Activity size={20} />, color: 'blue' },
            { label: 'Gross Rev', value: `₹${stats?.totalRevenue.toLocaleString()}`, icon: <TrendingUp size={20} />, color: 'emerald' },
            { label: 'In Stock', value: stats?.totalProducts, icon: <Package size={20} />, color: 'indigo' },
            { label: 'Low Stock', value: stats?.lowStockItems, icon: <AlertCircle size={20} />, color: 'rose' },
            { label: 'Customers', value: stats?.activeCustomers, icon: <Users size={20} />, color: 'amber' },
          ].map((kpi, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              key={idx} 
              className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50 flex flex-col gap-4 group hover:shadow-xl hover:shadow-blue-900/5 transition-all relative overflow-hidden"
            >
              <div className={`w-10 h-10 rounded-2xl bg-${kpi.color}-50 text-${kpi.color}-600 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                {kpi.icon}
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{kpi.label}</p>
                <h3 className="text-2xl font-black font-headline text-blue-950 italic">{kpi.value || 0}</h3>
              </div>
              <ArrowUpRight className="absolute top-4 right-4 text-slate-200 group-hover:text-primary transition-colors" size={20} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Category Distribution */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-[40px] shadow-sm border border-slate-50 overflow-hidden"
          >
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-lg font-black font-headline uppercase tracking-tighter italic">Stock Allocation</h3>
            </div>
            <div className="p-8 space-y-6">
              {categoryStats.map((c, i) => {
                const maxValue = Math.max(...categoryStats.map(cat => cat.products));
                const percentage = (c.products / maxValue) * 100;
                return (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{c.category}</span>
                      <span className="text-[10px] font-black italic">₹{c.inventory_value.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-slate-50 rounded-full h-3 overflow-hidden border border-slate-100 p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        className="bg-linear-to-r from-primary to-blue-900 h-full rounded-full shadow-sm"
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Order Status Distribution */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-[40px] shadow-sm border border-slate-50 overflow-hidden"
          >
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Activity size={20} />
              </div>
              <h3 className="text-lg font-black font-headline uppercase tracking-tighter italic">Ops Pipeline</h3>
            </div>
            <div className="p-8 space-y-6">
              {orderStats.map((o, i) => {
                const maxOrders = Math.max(...orderStats.map(os => os.count));
                const percentage = (o.count / maxOrders) * 100;
                const statusColors = {
                  pending: 'from-amber-400 to-amber-500',
                  processing: 'from-blue-500 to-blue-600',
                  shipped: 'from-indigo-500 to-indigo-600',
                  delivered: 'from-emerald-500 to-emerald-600',
                  cancelled: 'from-rose-500 to-rose-600'
                };
                return (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{o.status} State</span>
                      <span className="text-[10px] font-black italic font-headline">{o.count} Orders</span>
                    </div>
                    <div className="w-full bg-slate-50 rounded-full h-3 overflow-hidden border border-slate-100 p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        className={`bg-linear-to-r ${statusColors[o.status] || 'from-slate-400 to-slate-500'} h-full rounded-full shadow-sm`}
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Top Products */}
        {topProducts.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-[40px] shadow-sm border border-slate-50 overflow-hidden"
          >
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Zap size={20} />
              </div>
              <h3 className="text-lg font-black font-headline uppercase tracking-tighter italic">High Performance Assets</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/30 text-[9px] uppercase tracking-[0.3em] text-slate-400 font-black">
                  <tr>
                    <th className="px-8 py-6">Asset Resource</th>
                    <th className="px-8 py-6 text-right">Throughput</th>
                    <th className="px-8 py-6 text-right">Growth State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {topProducts.map((p, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-8 py-5 flex items-center gap-4">
                        <span className="w-8 h-8 md:w-10 md:h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xs font-black text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all shadow-inner">{(i + 1).toString().padStart(2, '0')}</span>
                        <span className="text-[11px] font-black text-on-surface uppercase tracking-tight group-hover:text-primary transition-colors">{p.name}</span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <span className="text-xs font-black text-blue-950 font-headline italic">{p.quantity} Units</span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full">
                          <TrendingUp size={12} />
                          <span className="text-[9px] font-black uppercase tracking-widest">Target Met</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </main>
  );
};

export default Analytics;
