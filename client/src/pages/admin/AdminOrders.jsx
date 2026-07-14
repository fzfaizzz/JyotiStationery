import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabaseClient';
import toast from 'react-hot-toast';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Helper to safely parse items JSON
  const getParsedItems = (items) => {
    if (!items) return [];
    if (typeof items === 'string') {
      try {
        return JSON.parse(items);
      } catch (e) {
        return [];
      }
    }
    return items;
  };

  useEffect(() => {
    fetchOrders();

    // 📡 LIVE DISPATCH LISTENER
    const orderSubscription = supabase
      .channel('admin:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
        if (payload.eventType === 'UPDATE') {
          setOrders(prev => prev.map(o => o.id === payload.new.id ? payload.new : o));
          setSelectedOrder(prev => prev?.id === payload.new.id ? payload.new : prev);
        } else if (payload.eventType === 'INSERT') {
          setOrders(prev => [payload.new, ...prev]);
          toast.success('New Dispatch Required!', { icon: '📦' });
        } else if (payload.eventType === 'DELETE') {
          setOrders(prev => prev.filter(o => o.id !== payload.old.id));
          setSelectedOrder(prev => prev?.id === payload.old.id ? null : prev);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(orderSubscription);
    };
  }, []);

  const fetchOrders = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      toast.error('Failed to sync order log');
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  const updateOrderStatus = async (id, status) => {
    // Optimistic Update: Change state locally first for immediate feedback
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    if (selectedOrder?.id === id) {
      setSelectedOrder(prev => ({ ...prev, status }));
    }

    try {
      const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', id)
        .select();

      if (error) throw error;
      
      // Verification: Check if any row was actually updated (RLS fallback)
      if (!data || data.length === 0) {
        throw new Error('No rows updated. Likely RLS restriction or ID mismatch.');
      }

      toast.success(`Status updated: ${status.toUpperCase()}`);
    } catch (err) {
      console.error('Update failed:', err);
      toast.error(`Sync failed: ${err.message || 'Permission Denied'}. Reverting...`);
      // Revert optimization if update fails
      fetchOrders(false);
    }
  };

  const getFilteredOrders = () => {
    let filtered = orders;

    // Filter by search term (order ID or customer email)
    if (searchTerm) {
      filtered = filtered.filter(o =>
        o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.shipping_address?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== 'All') {
      filtered = filtered.filter(o => o.status === filterStatus);
    }

    return filtered;
  };

  const handleExport = () => {
    const filtered = getFilteredOrders();
    const csv = [
      ['Order ID', 'Customer', 'Email', 'Total Amount', 'Status', 'Date'].join(','),
      ...filtered.map(o => [
        o.id,
        `"Customer"`,
        'N/A',
        o.total_amount,
        o.status,
        new Date(o.created_at).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Orders exported');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col min-h-full p-4 md:p-6 space-y-6 w-full max-w-full overflow-hidden">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-black font-headline text-on-surface tracking-tighter uppercase italic">Order Management</h2>
            <p className="text-[10px] md:text-sm font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Manage and track orders • JYOTI STATIONERS</p>
          </div>
          <button
            onClick={handleExport}
            className="px-4 py-2.5 bg-slate-100 text-slate-700 text-xs uppercase tracking-widest font-black rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">download</span>
            Export
          </button>
        </header>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-50 p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search by Order ID, Email or Name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all appearance-none"
            >
              <option value="All">All Orders</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black text-slate-600 flex items-center gap-2">
              <span className="material-symbols-outlined text-base">done_all</span>
              {getFilteredOrders().length} orders
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[32px] md:rounded-4xl shadow-sm border border-slate-50 overflow-hidden flex flex-col w-full">
          <div className="overflow-x-auto w-full custom-scrollbar">
            <table className="w-full min-w-[800px] text-left">
              <thead className="bg-slate-50/50 text-[9px] uppercase tracking-[0.2em] text-on-surface-variant font-black">
                <tr>
                  <th className="px-6 py-5">Image</th>
                  <th className="px-6 py-5">Order ID</th>
                  <th className="px-6 py-5">Customer Info</th>
                  <th className="px-6 py-5 text-center">Amount</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {getFilteredOrders().map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      {(() => {
                        const items = getParsedItems(o.items);
                        return (
                          <div className="relative w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-xl overflow-hidden border border-slate-100 flex items-center justify-center shrink-0">
                             {items[0]?.image_url ? (
                               <img 
                                 src={items[0].image_url} 
                                 alt={items[0].name} 
                                 className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                               />
                             ) : (
                               <span className="material-symbols-outlined text-slate-300">package_2</span>
                             )}
                             {items.length > 1 && (
                               <div className="absolute bottom-0 right-0 bg-primary/90 text-on-primary text-[8px] font-black px-1.5 py-0.5 rounded-tl-lg shadow-sm">
                                 +{items.length - 1}
                               </div>
                             )}
                          </div>
                        );
                      })()}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-[11px] font-black text-on-surface uppercase tracking-tighter">#{o.id.slice(0, 8)}</p>
                        <p className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest opacity-40">{new Date(o.created_at).toLocaleDateString()}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-[10px] font-black text-on-surface uppercase tracking-widest truncate max-w-[200px]">{o.shipping_address ? 'Customer Order' : 'Guest Investor'}</p>
                        <p className="text-[8px] font-bold text-on-surface-variant lowercase tracking-tight opacity-60 truncate max-w-[200px]">{o.user_id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-black text-xs italic">
                      ₹{o.total_amount?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border-0 ring-1 ring-inset ${
                          o.status === 'delivered' ? 'bg-green-500/10 text-green-600 ring-green-500/20' : 
                          o.status === 'out_for_delivery' ? 'bg-amber-500/10 text-amber-600 ring-amber-500/20' :
                          o.status === 'shipped' ? 'bg-blue-500/10 text-blue-600 ring-blue-500/20' : 
                          o.status === 'processing' ? 'bg-indigo-500/10 text-indigo-600 ring-indigo-500/20' :
                          o.status === 'pending' ? 'bg-slate-500/10 text-slate-600 ring-slate-500/20' :
                          'bg-red-500/10 text-red-600 ring-red-500/20'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setSelectedOrder(o)}
                        className="px-4 py-1.5 bg-slate-100/80 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-200 transition-all border border-slate-200/50"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 max-h-[90vh]">
              <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h3 className="text-xl font-black font-headline uppercase tracking-tighter italic">Order Details • #{selectedOrder.id.slice(0,8)}</h3>
                <button onClick={() => setSelectedOrder(null)} className="w-10 h-10 rounded-full hover:bg-slate-200 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-slate-400">close</span>
                </button>
              </div>
              
              <div className="p-8 overflow-y-auto space-y-8 flex-1 no-scrollbar">
                <div className="grid grid-cols-2 gap-8">
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-4">Customer Details</h4>
                    <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 space-y-2">
                       <p className="text-[11px] font-black text-on-surface uppercase tracking-widest truncate">{selectedOrder.user_id}</p>
                       <p className="text-[10px] font-bold text-on-surface-variant lowercase tracking-tight">System Identity</p>
                    </div>
                  </section>
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-4">Shipping Address</h4>
                    <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
                       <p className="text-[10px] font-bold text-on-surface-variant leading-relaxed">{selectedOrder.shipping_address}</p>
                    </div>
                  </section>
                </div>

                 <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-4">Order Items</h4>
                     <div className="space-y-3">
                       {getParsedItems(selectedOrder.items).map((item, idx) => (
                         <div key={idx} className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-2xl group hover:border-primary/20 transition-all shadow-sm">
                          {/* ... same modal item content ... */}
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="w-12 h-12 bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shrink-0">
                               <img 
                                 src={item.image_url || 'https://via.placeholder.com/150'} 
                                 alt={item.name} 
                                 className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                               />
                            </div>
                            <div className="min-w-0">
                               <p className="text-[11px] font-black text-on-surface uppercase tracking-widest group-hover:text-primary transition-colors truncate">{item.name}</p>
                               <p className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60 italic">{item.category}</p>
                            </div>
                          </div>
                          <div className="text-[10px] font-black tracking-widest text-right shrink-0">
                            <span className="text-slate-400">{item.quantity} ×</span> <span className="italic text-primary">₹{item.price?.toLocaleString()}</span>
                          </div>
                         </div>
                       ))}
                     </div>
                 </section>

                <div className="pt-6 border-t border-slate-100 flex justify-between items-end">
                   <div>
                     <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">Payment Status</p>
                     <p className={`text-xs font-black uppercase italic tracking-tighter ${selectedOrder.payment_status === 'completed' ? 'text-primary' : 'text-error'}`}>{selectedOrder.payment_status}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">Total Amount</p>
                     <p className="text-3xl font-black text-primary font-headline tracking-tighter italic">₹{selectedOrder.total_amount.toLocaleString()}</p>
                   </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                 <button onClick={() => updateOrderStatus(selectedOrder.id, 'shipped')} className="w-full sm:flex-1 py-3 bg-white border border-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-100 transition-all">Mark as Shipped</button>
                 <button onClick={() => updateOrderStatus(selectedOrder.id, 'out_for_delivery')} className="w-full sm:flex-1 py-3 bg-amber-500 text-white border border-amber-600 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:opacity-90 transition-all">Out for Delivery</button>
                 <button onClick={() => updateOrderStatus(selectedOrder.id, 'delivered')} className="w-full sm:flex-1 py-3 bg-linear-to-br from-primary to-blue-900 text-on-primary text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Confirm Delivery</button>
              </div>
            </div>
          </div>
        )}
      </main>
  );
};

export default AdminOrders;
