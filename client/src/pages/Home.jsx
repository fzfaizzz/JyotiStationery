import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Book, 
  BookOpen, 
  Edit3, 
  Briefcase, 
  Backpack, 
  ShoppingCart,
  ShoppingBag,
  Check,
  Star,
  Heart
} from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [addedToCartId, setAddedToCartId] = useState(null);
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      // scroll roughly one card width
      sliderRef.current.scrollBy({ left: direction * (window.innerWidth < 768 ? 200 : 300), behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedToCartId(product.id);
    setTimeout(() => setAddedToCartId(null), 1500);
  };

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const { data, error } = await supabase.from('products').select('*').limit(8);
        if (error) throw error;
        
        setFeaturedProducts(data || []);
      } catch (err) {
        console.error('Home: Featured fetch failed', err.message);
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedProducts();
  }, []);

  const categories = [
    { name: 'Books', icon: <Book className="w-5 h-5" />, count: 124, active: true },
    { name: 'Notebooks', icon: <BookOpen className="w-5 h-5" />, count: 98 },
    { name: 'Pens', icon: <Edit3 className="w-5 h-5" />, count: 86 },
    { name: 'Office', icon: <Briefcase className="w-5 h-5" />, count: 42 },
    { name: 'School Kits', icon: <Backpack className="w-5 h-5" />, count: 18 }
  ];

  return (
    <>
      <main className="max-w-screen-2xl mx-auto flex min-h-screen">
        {/* SideNavBar - Categories (Desktop Only) */}
        <aside className="h-[calc(100vh-72px)] w-64 hidden lg:flex flex-col border-r border-slate-200/50 sticky top-[72px] bg-slate-100 p-4 gap-2">
          <div className="mb-6 px-2">
            <h3 className="text-lg font-bold text-primary font-headline">Categories</h3>
            <p className="text-xs text-slate-500 font-medium">Choose by Category</p>
          </div>
          <nav className="flex flex-col gap-1">
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                to={`/shop?category=${cat.name}`}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  cat.active
                    ? 'bg-white text-primary font-semibold shadow-sm'
                    : 'text-slate-500 hover:bg-slate-200/50 hover:translate-x-1'
                }`}
              >
                <span className={cat.active ? 'text-primary' : ''}>{cat.icon}</span>
                <span className="font-body text-sm">{cat.name}</span>
              </Link>
            ))}
          </nav>
          {/* Member CTA */}
          <div className="mt-auto p-4 bg-primary-fixed/30 rounded-2xl border border-primary-fixed/50">
            <p className="text-on-primary-fixed-variant text-xs font-bold uppercase tracking-widest mb-2">Member Perks</p>
            <p className="text-on-surface-variant text-[11px] leading-relaxed mb-3">Get 10% off on all bulk orders above ₹5000.</p>
            <button className="w-full py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:opacity-90 transition-opacity">Upgrade Now</button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 px-3 md:px-6 lg:px-12 py-6 md:py-8 overflow-x-hidden pb-24 lg:pb-8">
          {/* Hero Banner */}
          <section className="relative h-[280px] md:h-[360px] lg:h-[420px] rounded-2xl md:rounded-3xl overflow-hidden mb-8 md:mb-12 ambient-shadow group">
            <img 
              alt="Premium Stationery Hero" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdGsUqkbUURPFWvLaq89ot2kTzfWtZsDYZQjzsMkRIbIki29VkOxtT6WgkFJUoWmLYoppbXWoLOhGRg39T8UBqmjbmX_tgeoLUAwFnBPxcL58HWxYy-StAwCA6d5dxs1LC76oGNtFYAP-5YkWLWxApL9HeVx148NTFnbJ2BoIlh9U-CY_iTQ1hKS6uOCP_PJKAz0HJ0ym1PuzBkw7OhU4_-Q0Modc4LmtF0oPAvxg8gqbCweB5k0TcAnWNf9XuY43oAWOwduTbaRs" 
            />
            <div className="absolute inset-0 bg-linear-to-r from-blue-900/80 via-blue-900/40 to-transparent flex items-center p-6 md:p-10 lg:p-16">
              <div className="max-w-xl">
                <h1 className="text-2xl md:text-4xl lg:text-6xl font-extrabold text-white mb-3 md:mb-4 leading-tight font-headline tracking-tighter shadow-sm">
                  New Collection <br/> for the New Season
                </h1>
                <p className="text-sm md:text-base text-blue-50/90 mb-4 md:mb-6 font-body max-w-sm leading-relaxed">
                  High-quality stationery for students and professionals.
                </p>
                <div className="flex gap-3">
                  <Link 
                    to="/shop" 
                    className="px-6 py-3 bg-linear-to-br from-primary to-primary-container text-on-primary rounded-xl font-bold text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95"
                  >
                    Shop Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button className="px-6 py-3 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
                    View Lookbook
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Categories Grid */}
          <section className="mb-12">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-on-surface mb-1 font-headline tracking-tight uppercase">Shop by Category</h2>
                <p className="text-xs text-on-surface-variant font-medium">Explore our curated selection across departments</p>
              </div>
              <Link to="/shop" className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all group uppercase tracking-widest">
                View All <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {categories.map((cat, idx) => (
                <Link key={idx} to={`/shop?category=${cat.name}`} className="group cursor-pointer block">
                  <div className="h-32 bg-surface-container-low rounded-2xl mb-3 flex items-center justify-center overflow-hidden transition-all group-hover:bg-primary-fixed border border-transparent group-hover:border-primary/10">
                    <div className="text-primary text-3xl transition-transform duration-300 group-hover:scale-110">
                      {cat.icon}
                    </div>
                  </div>
                  <h3 className="text-center font-bold text-xs text-on-surface group-hover:text-primary transition-colors uppercase tracking-widest">{cat.name}</h3>
                </Link>
              ))}
            </div>
          </section>

          {/* Featured Products */}
          <section className="mb-24">
            <div className="flex items-center gap-4 mb-6 md:mb-10">
              <h2 className="text-xl md:text-3xl font-extrabold text-on-surface font-headline">Featured Products</h2>
              <div className="h-px bg-outline-variant/20 flex-1"></div>
              <div className="flex gap-2">
                <button 
                  onClick={() => scrollSlider(-1)}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-outline-variant flex items-center justify-center transition-colors hover:bg-primary hover:text-white hover:border-primary active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5"/>
                </button>
                <button 
                  onClick={() => scrollSlider(1)}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-outline-variant flex items-center justify-center transition-colors hover:bg-primary hover:text-white hover:border-primary active:scale-95"
                >
                  <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            </div>

            <div className="w-full relative">
              <div 
                ref={sliderRef}
                className="flex gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory pt-2 pb-6 custom-scrollbar scroll-smooth"
              >
              {featuredProducts.map((p) => (
                <div key={p.id} className="min-w-[calc(65%-8px)] sm:min-w-[calc(45%-8px)] md:min-w-[calc(33.333%-22px)] lg:min-w-[calc(25%-24px)] bg-surface-container-lowest rounded-xl p-2 md:p-4 ambient-shadow card-hover transition-all group snap-start">
                  <Link to={`/product/${p.id}`} className="relative bg-surface-container-low rounded-lg aspect-square mb-3 md:mb-6 overflow-hidden block">
                    <img 
                      src={p.image_url} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                    {p.stock <= 0 && (
                      <div className="absolute top-2 left-2 bg-error text-white text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">Out of Stock</div>
                    )}
                  </Link>
                  <p className="text-[8px] md:text-[10px] font-bold text-secondary uppercase tracking-widest mb-0.5 md:mb-1">{p.category}</p>
                  <Link to={`/product/${p.id}`}>
                    <h4 className="font-bold text-on-surface text-[11px] md:text-base mb-1 md:mb-2 truncate group-hover:text-primary transition-colors">{p.name}</h4>
                  </Link>
                  <div className="flex justify-between items-center">
                    <span className="text-sm md:text-xl font-black text-primary">₹{p.price.toLocaleString()}</span>
                    {/* Desktop buttons */}
                    <div className="flex gap-1.5 md:gap-2">
                      <button 
                        onClick={() => {
                          addToCart(p);
                          navigate('/cart');
                        }}
                        className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
                        title="Buy Now"
                      >
                        <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
                      </button>
                      <button 
                        onClick={() => handleAddToCart(p)}
                        className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                          addedToCartId === p.id 
                          ? 'bg-tertiary text-on-tertiary scale-110' 
                          : 'bg-primary-fixed text-on-primary-fixed-variant hover:bg-primary hover:text-on-primary'
                        }`}
                        title="Add to Cart"
                      >
                        <AnimatePresence mode="wait">
                          {addedToCartId === p.id ? (
                            <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1.2 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                              <Check className="w-4 h-4 md:w-5 md:h-5" />
                            </motion.div>
                          ) : (
                            <motion.div key="cart" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            </div>
          </section>

          {/* Newsletter Section */}
          <section className="mb-24 relative rounded-2xl md:rounded-3xl overflow-hidden py-10 md:py-16 px-6 md:px-12 text-center bg-primary-container">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl font-black text-white mb-4 font-headline uppercase tracking-tighter">Stay Updated</h2>
              <p className="text-blue-100 mb-8 font-body">
                Subscribe to get the latest updates on new products and special offers for your workspace.
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input 
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-blue-200 focus:ring-2 ring-white/30 outline-none transition-all" 
                  placeholder="Enter your email address" 
                  type="email"
                />
                <button 
                  type="button"
                  className="bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default Home;
