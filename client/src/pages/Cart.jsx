import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  Minus, 
  ShoppingBag, 
  ShieldCheck,
  Truck,
  Tag
} from 'lucide-react';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      toast.error('Please login to proceed to checkout');
      navigate('/auth?redirect=checkout');
      return;
    }
    navigate('/checkout');
  };

  const subtotal = getCartTotal();
  const gst = subtotal * 0.18;
  const shipping = subtotal > 2000 || subtotal === 0 ? 0 : 99;
  const total = subtotal + gst + shipping;

  if (cart.length === 0) {
    return (
      <div className="bg-background min-h-screen flex flex-col font-body">
                <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="w-24 h-24 bg-surface-container-low rounded-full flex items-center justify-center mb-6 text-outline">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-4xl font-black font-headline text-on-surface mb-4 uppercase tracking-tighter italic">Your Cart is Empty</h2>
          <p className="text-on-surface-variant max-w-xs mb-10 leading-relaxed font-medium">Add some premium stationery to your collection to proceed.</p>
          <Link to="/shop" className="px-10 py-4 bg-primary text-on-primary rounded-2xl font-black hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95 uppercase tracking-widest text-[10px]">
            Explore Shop
          </Link>
        </div>
              </div>
    );
  }

  return (
    <div className="bg-background min-h-screen font-body text-on-surface selection:bg-primary/10">
            
      <main className="max-w-7xl mx-auto px-3 md:px-6 py-8 md:py-12 pb-24 lg:pb-12">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left: Cart Items */}
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-10">
              <h1 className="text-3xl font-black font-headline tracking-tighter text-blue-900 uppercase italic">
                My Cart <span className="text-slate-300 font-normal text-xl ml-2 tracking-normal italic">({cart.length} items)</span>
              </h1>
              <button 
                onClick={clearCart}
                className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
              >
                Clear Cart
              </button>
            </div>
            
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm border border-slate-50 flex items-center gap-4 md:gap-8 group hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-xl md:rounded-2xl bg-slate-50 overflow-hidden shrink-0">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform" src={item.image_url} alt={item.name} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-headline font-black text-blue-900 uppercase tracking-tight leading-tight mb-0.5 md:mb-1 text-xs md:text-base truncate max-w-[120px] md:max-w-none">{item.name}</h3>
                    <p className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden md:block">Midnight Blue | Fine Nib</p>
                    
                    <div className="mt-4 flex items-center gap-6">
                      <div className="flex items-center bg-slate-50 rounded-xl px-2 py-1.5 border border-slate-100">
                        <button 
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="p-1 hover:text-primary transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-4 font-black text-xs min-w-[32px] text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-primary transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] font-black text-error uppercase tracking-widest hover:text-error/80 transition-colors"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-black font-headline text-blue-900 italic">₹{item.price.toLocaleString()}</p>
                    {item.quantity > 1 && (
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">₹{item.price.toLocaleString()} each</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Order Summary Sidebar */}
          <div className="w-full lg:w-[380px] sticky top-28">
            <div className="bg-white rounded-[40px] p-8 shadow-2xl shadow-slate-900/5 border border-slate-50 mb-6">
              <h2 className="text-xl font-black font-headline text-blue-900 mb-8 uppercase tracking-tighter">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm font-medium text-slate-500">
                  <span className="">Subtotal</span>
                  <span className="text-blue-900 font-bold">₹{subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-slate-500">
                  <span className="">Estimated GST (18%)</span>
                  <span className="text-blue-900 font-bold">₹{gst.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-slate-500">
                  <span className="">Shipping</span>
                  <span className={`font-black uppercase text-[10px] tracking-widest ${shipping === 0 ? 'text-tertiary' : 'text-blue-900'}`}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-semibold text-slate-900 mb-1">Total</span>
                  <span className="text-3xl font-black font-headline text-blue-900 italic tracking-tighter text-shadow-sm">₹{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-xs uppercase tracking-[0.2em]"
              >
                Proceed to Checkout
              </button>
              
            <div className="mt-4 text-center">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                  Secure SSL Encryption • 7-Day Returns
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

          </div>
  );
};

export default Cart;
