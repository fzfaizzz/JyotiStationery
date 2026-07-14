import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabaseClient';
import { toast } from 'react-hot-toast';
import { 
  Package, 
  MapPin, 
  CreditCard, 
  ChevronRight, 
  ArrowLeft,
  Truck,
  ShieldCheck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.full_name || '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return toast.error('Your cart is empty');

    // Validate form
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      return toast.error('Please fill in all required fields');
    }

    console.log('📦 [CHECKOUT] Submitting order...');
    const loadingToast = toast.loading('Processing your order...');
    setLoading(true);

    // Safety timeout to prevent hanging (8 seconds)
    const checkoutTimeout = setTimeout(() => {
      console.warn('❌ [CHECKOUT] Overall request timeout after 8 seconds');
      setLoading(false);
      toast.error('Request timeout. Please check your connection and try again.', { id: loadingToast });
    }, 8000);

    try {
      // 1. Get current user ID
      const currentUserId = user?.id;
      
      console.log('📦 [CHECKOUT] Saving directly to Mock Supabase...');
      
      // Order Data for Supabase
      const orderEntry = {
        user_id: currentUserId || 'guest-' + Math.random().toString(36).substr(2, 9),
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image_url: item.image_url || '/images/placeholder.png'
        })),
        total_amount: getCartTotal() + (getCartTotal() * 0.18), // Including tax
        shipping_address: `${formData.fullName} - ${formData.address}, ${formData.city} - ${formData.pincode}. Phone: ${formData.phone}`,
        status: 'pending',
        payment_status: 'pending'
      };

      // 2. Perform Real Supabase Insert
      const { data: newOrder, error: insertError } = await supabase
        .from('orders')
        .insert([orderEntry])
        .select();

      if (insertError) throw insertError;
      
      const orderId = newOrder?.[0]?.id || 'ORD-' + Math.floor(Math.random() * 1000000);
      console.log('✅ [CHECKOUT] Order created (Mock Mode):', orderId);

      toast.success('Order Placed Successfully!', { id: loadingToast });
      clearCart();
      
      // Navigate to invoice
      navigate(`/invoice/${orderId}`);
      
    } catch (err) {
      console.error('❌ [CHECKOUT] Full Error:', err);
      toast.error('Failed to create order: ' + (err.message || 'Unknown error'), { id: loadingToast });
    } finally {
      clearTimeout(checkoutTimeout);
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-background min-h-screen">
                <div className="max-w-4xl mx-auto px-6 py-32 text-center">
          <div className="w-24 h-24 bg-surface-variant rounded-full flex items-center justify-center mx-auto mb-8">
            <Package className="w-12 h-12 text-on-surface-variant opacity-20" />
          </div>
          <h2 className="text-4xl font-black font-headline text-on-surface mb-4 uppercase tracking-tighter italic">Your cart is empty</h2>
          <p className="text-on-surface-variant/60 mb-12 font-medium">Add some quality stationery to your collection before proceeding.</p>
          <button onClick={() => navigate('/shop')} className="px-10 py-4 bg-primary text-white font-black rounded-2xl uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-primary/20">Return to Shop</button>
        </div>
              </div>
    );
  }

  return (
    <div className="bg-background min-h-screen font-body">
            
      <main className="max-w-7xl mx-auto px-3 md:px-6 py-12 md:py-20 pb-24 lg:pb-20">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Form Side */}
          <div className="flex-1 w-full">
            <div className="flex items-center gap-4 mb-12">
              <button onClick={() => navigate('/cart')} className="p-3 hover:bg-surface-variant rounded-2xl transition-all">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-5xl font-black font-headline tracking-tighter uppercase italic text-on-surface">Checkout</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Shipping Section */}
              <section className="space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-on-surface">Shipping Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Full Name</label>
                    <input 
                      type="text" name="fullName" required value={formData.fullName} onChange={handleChange}
                      className="w-full bg-surface-variant border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-primary transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Phone Number</label>
                    <input 
                      type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                      className="w-full bg-surface-variant border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-primary transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Street Address</label>
                    <textarea 
                      name="address" required value={formData.address} onChange={handleChange} rows="3"
                      className="w-full bg-surface-variant border-none rounded-3xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-primary transition-all resize-none"
                      placeholder="Complex name, Building No, Area..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">Pincode</label>
                    <input 
                      type="text" name="pincode" required value={formData.pincode} onChange={handleChange}
                      className="w-full bg-surface-variant border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-primary transition-all"
                      placeholder="XXXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-1">City</label>
                    <input 
                      type="text" name="city" required value={formData.city} onChange={handleChange}
                      className="w-full bg-surface-variant border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-primary transition-all"
                      placeholder="Mumbai"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section className="space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-on-surface">Payment Method</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`relative p-6 rounded-3xl border-2 transition-all cursor-pointer ${formData.paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-surface-variant'}`}>
                    <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleChange} className="hidden" />
                    <div className="flex items-center gap-4">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'cod' ? 'border-primary' : 'border-on-surface-variant/20'}`}>
                        {formData.paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-widest text-on-surface">Cash on Delivery</p>
                        <p className="text-[10px] font-bold text-on-surface-variant/60 mt-1 uppercase tracking-tight">Pay on delivery</p>
                      </div>
                    </div>
                  </label>

                  <label className={`relative p-6 rounded-3xl border-2 border-surface-variant opacity-50 cursor-not-allowed group`}>
                    <input type="radio" disabled className="hidden" />
                    <div className="flex items-center gap-4">
                      <div className="w-5 h-5 rounded-full border-2 border-on-surface-variant/20"></div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-widest text-on-surface">Digital Payment</p>
                        <p className="text-[10px] font-bold text-primary mt-1 uppercase tracking-tight italic">Upcoming Module</p>
                      </div>
                    </div>
                  </label>
                </div>
              </section>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-6 bg-primary text-white font-black rounded-[32px] uppercase tracking-[0.2em] text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? 'Processing Order...' : 'Confirm Order'} 
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Order Summary Side */}
          <div className="w-full lg:w-[420px] bg-white rounded-3xl p-6 shadow-sm shadow-slate-900/5 border border-slate-100 flex flex-col gap-4">
            <h3 className="text-xl font-black font-headline tracking-tighter uppercase italic mb-8 pb-4 border-b border-slate-100 flex items-center justify-between">
              Order Summary
              <span className="text-slate-300 text-xs font-bold italic normal-case tracking-normal">({cart.length} items)</span>
            </h3>
            
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar mb-8">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center group">
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center text-[8px] font-black text-primary italic">
                      {item.quantity}
                    </div>
                    <p className="text-xs font-black text-on-surface uppercase tracking-tight group-hover:text-primary transition-colors">{item.name}</p>
                  </div>
                  <p className="text-xs font-black text-on-surface italic">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 py-8 border-t border-slate-100">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">
                <span>Items Total</span>
                <span>₹{getCartTotal().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">
                <span>GST (18%)</span>
                <span>₹{(getCartTotal() * 0.18).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-primary italic">
                <span>Delivery Charge</span>
                <span>FREE</span>
              </div>
            </div>

            <div className="pt-6 border-t-2 border-slate-950 flex justify-between items-center mb-8">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-on-surface">Grand Total</span>
              <span className="text-4xl font-black font-headline tracking-tighter italic text-primary">₹{(getCartTotal() * 1.18).toLocaleString()}</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-green-500 mt-1" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">Secure Purchase</p>
                  <p className="text-[9px] text-slate-500 font-medium leading-relaxed">Your data is safe with our encrypted checkout process.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

          </div>
  );
};

export default Checkout;
