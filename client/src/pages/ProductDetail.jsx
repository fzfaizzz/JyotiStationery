import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    
    // Safety timeout to prevent stuck spinner (5 seconds)
    const productTimeout = setTimeout(() => {
      console.warn('🔍 [PRODUCT] Product fetch timeout, clearing loading state');
      setLoading(false);
    }, 5000);

    try {
      // 1. Fetch main product
      console.log('🔍 [PRODUCT] Fetching ID (Mock Mode):', id);
      const { data: mainProduct, error: mainError } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (mainError || !mainProduct) {
        throw new Error('Product not found');
      } else {
        setProduct({
          ...mainProduct,
          image_url: mainProduct.image_url || '/images/placeholder.png'
        });
      }
      
      // 2. Fetch related products
      const { data: related, error: relError } = await supabase
        .from('products')
        .select('*')
        .neq('id', id)
        .limit(4);
      
      if (!relError && related) {
        setRelatedProducts(related);
      }
      
    } catch (err) {
      console.error('❌ [PRODUCT] Error fetching product:', err.message);
      toast.error('Product not found');
      navigate('/shop');
    } finally {
      clearTimeout(productTimeout);
      setLoading(false);
      window.scrollTo(0, 0);
    }
  };

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
                <div className="max-w-screen-2xl mx-auto px-6 py-20 flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-background min-h-screen flex flex-col">
                <div className="flex-1 flex flex-col items-center justify-center px-6 py-20">
          <h2 className="text-3xl font-black font-headline text-on-surface mb-4">PRODUCT NOT FOUND</h2>
          <Link to="/shop" className="text-primary font-bold underline">Return to Shop</Link>
        </div>
              </div>
    );
  }

  const mrp = Math.round(product.price * 1.23);
  const discount = Math.round(((mrp - product.price) / mrp) * 100);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    setIsAdded(true);
    toast.success(`${quantity} x ${product.name} added to cart.`);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-background min-h-screen font-body">
            
      <main className="max-w-screen-2xl mx-auto px-3 md:px-6 py-8 md:py-12 flex flex-col gap-10 md:gap-16 lg:gap-24 pb-24 lg:pb-12">
        {/* Product Detail Section - Side by Side */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 lg:gap-16 items-start">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:gap-6">
            <div className="bg-white rounded-3xl overflow-hidden max-h-70vh flex items-center justify-center relative group border border-outline-variant/10 shadow-sm">
              <img 
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" 
                src={product.image_url} 
                alt={product.name}
              />
              <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1 rounded-full shadow-sm text-[10px] font-black tracking-widest uppercase text-primary border border-primary/10">
                {product.category} Hub
              </div>
            </div>
            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3 lg:gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-2xl bg-white p-2 border border-outline-variant/15 cursor-pointer hover:border-primary transition-colors flex items-center justify-center">
                  <img className="w-full h-full object-contain opacity-60 hover:opacity-100 transition-opacity" src={product.image_url} alt="Product view" />
                </div>
              ))}
              <div className="aspect-square rounded-2xl bg-surface-container-low p-2 border border-outline-variant/15 flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                <span className="text-[10px] font-black text-outline uppercase tracking-widest">+2 more</span>
              </div>
            </div>
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-5 flex flex-col pt-4">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-[10px] font-black text-outline/60 mb-6 uppercase tracking-widest overflow-hidden">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span className="material-symbols-outlined text-[12px]">chevron_right</span>
              <Link to="/shop" className="hover:text-primary transition-colors truncate">{product.category || 'Catalog'}</Link>
              <span className="material-symbols-outlined text-[12px]">chevron_right</span>
              <span className="text-on-surface truncate max-w-[150px]">{product.name}</span>
            </nav>

            <h1 className="text-3xl lg:text-4xl font-headline font-black text-on-surface leading-tight mb-2 uppercase tracking-tighter italic">
              {product.name}
            </h1>
            <p className="text-primary/60 font-black text-xs uppercase tracking-[0.3em] mb-6">{product.category} Premium Edition</p>

            {/* Rating & Stock */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center text-secondary gap-0.5">
                {[1,2,3,4].map(i => <span key={i} className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>)}
                <span className="material-symbols-outlined text-sm">star</span>
              </div>
              <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">4.8 (124 reviews)</span>
              <div className="h-3 w-px bg-outline-variant/30"></div>
              {product.stock <= 0 && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-error/10 rounded-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>
                  <span className="text-[10px] font-black text-error uppercase tracking-widest">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Price Card */}
            <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-blue-950/30 border border-slate-50 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
              
              <div className="flex flex-col mb-8 relative z-10">
                <span className="text-[10px] font-black text-outline uppercase tracking-[0.25em] mb-4 pl-1">Price Details</span>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-headline font-black text-primary tracking-tighter italic">₹{product.price.toLocaleString()}</span>
                  <div className="flex flex-col">
                    <span className="text-xs text-outline line-through font-bold">₹{mrp.toLocaleString()}</span>
                    <span className="text-[9px] font-black text-on-tertiary-container bg-tertiary-container/20 px-1.5 py-0.5 rounded tracking-widest uppercase">{discount}% Off</span>
                  </div>
                </div>
                <span className="text-[9px] font-bold text-on-surface-variant mt-2 uppercase tracking-widest opacity-60">* GST will be added at checkout</span>
              </div>

              <div className="flex flex-col gap-6 relative z-10">
                {/* Quantity Selector */}
                <div className="flex items-center justify-between px-2">
                  <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">Quantity</span>
                  <div className="flex items-center bg-slate-50 rounded-2xl p-1 border border-slate-100 shadow-inner">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white hover:shadow-sm transition-all text-slate-400 hover:text-primary active:scale-90"
                    >
                      <span className="material-symbols-outlined text-[18px]">remove</span>
                    </button>
                    <span className="w-10 text-center font-black text-xs text-blue-900">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white hover:shadow-sm transition-all text-slate-400 hover:text-primary active:scale-90"
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button 
                    onClick={() => {
                      addToCart({ ...product, quantity });
                      navigate('/cart');
                    }}
                    className="flex-1 bg-primary text-on-primary py-4 rounded-2xl font-black uppercase tracking-widest hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-3 group"
                  >
                    Buy Now
                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                  <button 
                    onClick={handleAddToCart}
                    className={`flex-1 py-4 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 active:scale-95 flex items-center justify-center gap-3 ${
                      isAdded 
                      ? 'bg-tertiary text-on-tertiary scale-105' 
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {isAdded ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1.2, rotate: 0 }}
                          exit={{ scale: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="w-5 h-5" />
                          <span>Added!</span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="cart"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="flex items-center gap-3"
                        >
                          <ShoppingCart className="w-5 h-5" />
                          <span>Add to Cart</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </div>

            {/* Info Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl border border-outline-variant/10 bg-white/40 group hover:border-primary/20 transition-colors">
                <span className="material-symbols-outlined text-primary text-xl group-hover:scale-110 transition-transform">local_shipping</span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-tighter">Fast Delivery</p>
                  <p className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">2-4 Business Days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl border border-outline-variant/10 bg-white/40 group hover:border-primary/20 transition-colors">
                <span className="material-symbols-outlined text-primary text-xl group-hover:scale-110 transition-transform">verified_user</span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-tighter">JYOTI Certified</p>
                  <p className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Original Quality</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Description & Highlights */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-8 border-b border-outline-variant/20 mb-8 overflow-x-auto no-scrollbar">
              <button className="pb-4 text-[10px] font-black border-b-2 border-primary text-primary tracking-[0.2em] uppercase shrink-0">Specifications</button>
              <button className="pb-4 text-[10px] font-bold text-outline hover:text-on-surface transition-colors tracking-[0.2em] uppercase shrink-0">Composition</button>
              <button className="pb-4 text-[10px] font-bold text-outline hover:text-on-surface transition-colors tracking-[0.2em] uppercase shrink-0">User Insights (124)</button>
            </div>
            <div className="prose prose-slate max-w-none">
              <h3 className="text-xl font-headline font-black text-blue-900 mb-4 uppercase tracking-tighter italic">High Quality Product</h3>
              <p className="text-on-surface-variant leading-relaxed text-sm lg:text-base font-medium mb-8">
                {product.description || "This premium product shows our commitment to high quality. Designed for everyone, it offers great durability and a clean look for your workspace."}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-10">
                <div className="flex flex-col gap-3 p-6 rounded-3xl bg-white border border-slate-50 shadow-sm">
                  <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">diamond</span>
                  </div>
                   <h4 className="font-black text-xs uppercase tracking-widest">Durable Material</h4>
                  <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed">Made with high-quality materials for long-lasting use and a great feel.</p>
                </div>
                <div className="flex flex-col gap-3 p-6 rounded-3xl bg-white border border-slate-50 shadow-sm">
                  <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                  </div>
                  <h4 className="font-black text-xs uppercase tracking-widest">Modern Design</h4>
                  <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed">A clean and modern design that looks perfect on any desk.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="bg-surface-container rounded-4xl p-8 flex flex-col gap-6 sticky top-28 border border-outline-variant/10">
              <h4 className="font-headline font-black text-base uppercase tracking-tighter italic">Key Features</h4>
              <ul className="flex flex-col gap-4">
                {['Strong and Durable Body', 'High Precision Performance', 'Premium Gift Packaging', 'Quality Tested'].map((trait, i) => (
                  <li key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
                    <span className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[8px] animate-bounce-subtle">✓</span>
                    {trait}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="flex flex-col gap-8 md:gap-10">
            <div className="flex items-end justify-between px-2">
              <div>
                <h2 className="text-2xl font-headline font-black text-blue-900 tracking-tighter uppercase italic">Recommended for You</h2>
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mt-1">Complete your collection</p>
              </div>
              <Link to="/shop" className="text-[10px] font-black text-primary flex items-center gap-2 group uppercase tracking-[0.2em] pb-1">
                Explore All
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-8">
              {relatedProducts.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="flex flex-col gap-3 group relative bg-white p-3 rounded-3xl border border-slate-50 shadow-sm hover:shadow-xl transition-all">
                  <div className="bg-slate-50 aspect-square rounded-2xl overflow-hidden relative border border-slate-100 flex items-center justify-center p-4">
                    <img className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" src={p.image_url} alt={p.name} />
                  </div>
                  <div className="flex flex-col px-1">
                    <h4 className="font-black text-[12px] text-on-surface group-hover:text-primary transition-colors uppercase tracking-tight truncate leading-tight mb-1">{p.name}</h4>
                    <p className="text-[9px] font-bold text-outline uppercase tracking-widest mb-2">{p.category}</p>
                    <span className="font-black text-sm text-primary italic">₹{p.price.toLocaleString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

          </div>
  );
};

export default ProductDetail;
