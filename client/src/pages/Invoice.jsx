import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { 
  CheckCircle, 
  Download, 
  Printer, 
  Share2, 
  ArrowLeft,
  Calendar,
  CreditCard,
  User,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

const Invoice = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvoice();
  }, [orderId]);

  const fetchInvoice = async () => {
    setLoading(true);
    try {
      console.log('🔍 [INVOICE] Fetching Order (Mock Mode):', orderId);
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle();

      if (error || !data) throw new Error('Order not found');
      setOrder(data);
    } catch (err) {
      console.error('Invoice Error:', err.message);
      toast.error('Order record not found');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => window.print();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-3xl font-black font-headline text-slate-900 mb-4 uppercase tracking-tighter italic">Order Not Found</h2>
        <p className="text-slate-500 mb-8 font-medium">We couldn't find your order details in our records.</p>
        <Link to="/shop" className="px-8 py-3 bg-primary text-white font-black rounded-2xl uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-lg shadow-primary/20">Return to Shop</Link>
      </div>
    );
  }

  const subtotal = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const gst = subtotal * 0.18;

  return (
    <div className="bg-background min-h-screen font-body">
            
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex justify-between items-center mb-12 print:hidden">
          <Link to="/shop" className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Return to Shop
          </Link>
          <div className="flex gap-4">
            <button onClick={handlePrint} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-slate-600 shadow-sm">
              <Printer className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg shadow-primary/20">
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>

        {/* Invoice Page */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm shadow-slate-900/5 border border-slate-50 flex flex-col gap-8 md:gap-12 relative overflow-hidden print:shadow-none print:border-none">
          {/* Header */}
          <div className="bg-linear-to-br from-primary/5 to-primary/10 p-12 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h1 className="text-3xl font-black font-headline tracking-tighter uppercase italic text-primary">JYOTI STATIONERS</h1>
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60 leading-relaxed max-w-[240px]">
                Quality Stationery Shop • A-3, Sector 4, Shanti Nagar, Mira Road (E)
              </p>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-black font-headline tracking-tighter uppercase italic opacity-10 mb-2">Order</h2>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Number</p>
                <p className="text-sm font-black text-primary font-mono lowercase">{order.id?.slice(0, 16) || 'Pending'}</p>
              </div>
            </div>
          </div>

          <div className="p-12 space-y-12">
            {/* Meta Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Order Date</span>
                </div>
                <p className="text-xs font-black text-slate-900">{order.created_at ? new Date(order.created_at).toLocaleDateString(undefined, { dateStyle: 'long' }) : 'Processing...'}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-400">
                  <CreditCard className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Payment</span>
                </div>
                <p className="text-xs font-black text-slate-900 uppercase tracking-tight">Standard Payment</p>
              </div>
              <div className="space-y-2 md:col-span-2">
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Shipping Address</span>
                </div>
                <p className="text-xs font-black text-slate-900 leading-snug">{order.shipping_address}</p>
              </div>
            </div>

            {/* Table */}
            <div className="border border-slate-100 rounded-3xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[9px] font-black uppercase tracking-widest text-slate-400">
                  <tr>
                    <th className="px-8 py-5">Item Description</th>
                    <th className="px-8 py-5 text-center">Quantity</th>
                    <th className="px-8 py-5 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {order.items.map((item, idx) => (
                    <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] font-black text-primary italic">{(idx + 1).toString().padStart(2, '0')}</span>
                          <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{item.name}</p>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center text-xs font-black text-slate-500">{item.quantity} Units</td>
                      <td className="px-8 py-6 text-right text-xs font-black text-slate-900 italic">₹{(item.price * item.quantity).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 bg-slate-50/50 p-8 rounded-2xl border border-slate-100">
              <div className="max-w-[280px]">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Verified Transaction</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                  This electronic documentation validates the successful procurement of assets. Standard warranty protocols apply as per the JYOTI STATIONERS directive.
                </p>
              </div>
              
              <div className="w-full md:w-80 space-y-4">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <span>GST (18%)</span>
                  <span>₹{gst.toLocaleString()}</span>
                </div>
                <div className="mt-12 pt-8 border-t border-slate-100 bg-white p-8 rounded-2xl text-center">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Grand Total</span>
                  <span className="text-3xl font-black font-headline tracking-tighter italic text-primary">₹{order.total_amount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Card */}
          <div className="bg-slate-950 text-white p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary via-blue-500 to-primary"></div>
            <p className="text-[11px] font-black uppercase tracking-[0.4em] mb-4 opacity-40">Jyoti Stationers - Shop Hub</p>
            <h3 className="text-xl font-black font-headline tracking-tighter uppercase italic mb-6">Thank You for Shopping with Us</h3>
            <div className="text-[9px] font-bold opacity-30 flex justify-center gap-6 uppercase tracking-[0.2em]">
               <span>Order Registry: JS-2026</span>
               <span>Digital Signature: Verified</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Invoice;
