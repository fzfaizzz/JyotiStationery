import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [addedToCartId, setAddedToCartId] = useState(null);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedToCartId(product.id);
    setTimeout(() => setAddedToCartId(null), 1500);
  };
  
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState(5000);
  const [sortBy, setSortBy] = useState('Popularity');

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    
    try {
      console.log('🛍️ [SHOP] Fetching products (Mock Mode)...');
      
      const { data, error } = await supabase.from('products').select('*');
      if (error) throw error;
      
      let filteredData = data || [];

      // Apply category filter client-side
      if (selectedCategory !== 'All') {
        filteredData = filteredData.filter(p => p.category === selectedCategory);
      }
      
      console.log('✅ [SHOP] Successfully loaded', filteredData.length, 'products');
      setProducts(filteredData);
    } catch (err) {
      console.error('❌ [SHOP] Error:', err.message);
      toast.error('Failed to load inventory');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'All', icon: 'filter_list', count: 248 },
    { name: 'Books', icon: 'menu_book', count: 124 },
    { name: 'Notebooks', icon: 'book', count: 98 },
    { name: 'Pens', icon: 'edit', count: 86 },
    { name: 'Office', icon: 'business_center', count: 42 },
    { name: 'School Kits', icon: 'backpack', count: 18 }
  ];

  const searchQuery = searchParams.get('search') || '';

  const filteredProducts = products.filter(p => {
    const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
    const priceMatch = p.price <= priceRange;
    const searchMatch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && priceMatch && searchMatch;
  });

  return (
    <>
      <main className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-4 md:gap-8 px-3 md:px-6 py-6 md:py-10 pb-24 lg:pb-10">
        {/* SideNavBar (Filters) */}
        <aside className="w-64 shrink-0 hidden lg:flex flex-col gap-8">
          <div>
            <h3 className="font-headline font-extrabold text-lg text-primary mb-4">Categories</h3>
            <div className="flex flex-col gap-1">
              {categories.map((cat, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center justify-between group px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedCategory === cat.name 
                    ? 'bg-white shadow-sm text-blue-700 font-semibold' 
                    : 'text-slate-500 hover:bg-slate-200/50'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                    {cat.name}
                  </span>
                  <span className="text-xs opacity-50">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline font-extrabold text-sm text-on-surface uppercase tracking-widest mb-4">Price Range</h3>
            <div className="space-y-4">
              <input 
                type="range" 
                min="0" 
                max="10000" 
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-primary bg-surface-container-high h-1.5 rounded-full appearance-none cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>₹0</span>
                <span>₹{priceRange.toLocaleString()}+</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-headline font-extrabold text-sm text-on-surface uppercase tracking-widest mb-4">Availability</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
                <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">In Stock</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group opacity-50">
                <input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
                <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">Out of Stock</span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-blue-950/30 border border-slate-50 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-on-primary-container font-headline font-bold text-lg leading-tight mb-2">Bulk Orders?</h4>
              <p className="text-on-primary-container/80 text-xs mb-4">Special discounts on large quantities for offices and schools.</p>
              <button className="bg-white text-primary px-4 py-2 rounded-lg text-xs font-bold hover:shadow-lg transition-all">Get Quote</button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-8xl" style={{fontVariationSettings: "'FILL' 1"}}>business_center</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1">
          {/* Mobile Category Filter (horizontal scroll) */}
          <div className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar mb-4 -mx-1 px-1">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl whitespace-nowrap text-[10px] font-black uppercase tracking-wider transition-all ${
                  selectedCategory === cat.name
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white text-slate-500 border border-slate-100'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
          
          {/* Header & Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-8">
            <div>
              <h1 className="text-xl md:text-3xl font-headline font-black text-blue-900 tracking-tight uppercase">{selectedCategory} Collection</h1>
              <p className="text-slate-500 text-xs md:text-sm mt-1">Showing {filteredProducts.length} items</p>
            </div>
            <div className="flex items-center gap-2 md:gap-4 bg-surface-container-low p-1.5 rounded-2xl">
              <span className="text-[9px] md:text-[10px] font-black text-outline uppercase tracking-widest pl-2 md:pl-3">Sort:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border-none rounded-xl text-[10px] md:text-xs font-black px-3 md:px-4 py-2 focus:ring-2 ring-primary/10 cursor-pointer shadow-sm"
              >
                <option>Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {loading ? (
              // Skeleton Loader
              [1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className="bg-white p-3 rounded-2xl shadow-sm border border-transparent">
                  <div className="aspect-square rounded-xl skeleton mb-3"></div>
                  <div className="h-3 w-2/3 skeleton rounded-full mb-2"></div>
                  <div className="h-2 w-1/2 skeleton rounded-full mb-4"></div>
                  <div className="h-8 w-1/3 skeleton rounded-full"></div>
                </div>
              ))
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <div key={p.id} className="group relative bg-surface-container-lowest p-2 md:p-3 rounded-xl md:rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/10">
                  <Link to={`/product/${p.id}`} className="relative aspect-square rounded-lg md:rounded-xl bg-surface-container-low overflow-hidden mb-2 md:mb-3 block">
                    <img alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={p.image_url} />
                    {p.stock <= 0 && (
                      <div className="absolute top-1.5 left-1.5 md:top-2 md:left-2 bg-error text-white text-[7px] md:text-[8px] font-black px-1.5 md:px-2 py-0.5 rounded-md uppercase tracking-wider">Out of Stock</div>
                    )}
                  </Link>
                  <div className="px-0.5 md:px-1">
                    <Link to={`/product/${p.id}`}>
                      <h3 className="font-headline font-bold text-on-surface text-[11px] md:text-sm group-hover:text-primary transition-colors uppercase tracking-tight truncate leading-tight mb-0.5 md:mb-1">{p.name}</h3>
                    </Link>
                    <p className="text-slate-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest mb-2 md:mb-3">{p.category}</p>
                    <div className="flex items-center justify-between pb-1 md:pb-2">
                      <span className="text-primary font-black text-sm md:text-base italic">₹{p.price.toLocaleString()}</span>
                      <div className="flex gap-1 md:gap-2">
                        <button 
                          onClick={() => {
                            addToCart(p);
                            navigate('/cart');
                          }}
                          className="hidden sm:block px-3 py-1.5 bg-primary text-on-primary text-[9px] font-black rounded-lg hover:opacity-90 transition-all uppercase tracking-tighter"
                        >
                          Buy Now
                        </button>
                        <button 
                          onClick={() => handleAddToCart(p)}
                          className={`p-1.5 rounded-lg transition-all duration-300 flex items-center justify-center ${
                            addedToCartId === p.id 
                            ? 'bg-tertiary text-on-tertiary scale-110' 
                            : 'bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary'
                          }`}
                          title="Add to Cart"
                        >
                          <AnimatePresence mode="wait">
                            {addedToCartId === p.id ? (
                              <motion.div
                                key="check"
                                initial={{ scale: 0, rotate: -45 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, opacity: 0 }}
                              >
                                <Check className="w-4.5 h-4.5" />
                              </motion.div>
                            ) : (
                              <motion.div
                                key="cart"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                              >
                                <ShoppingCart className="w-4.5 h-4.5" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <span className="material-symbols-outlined text-6xl text-outline mb-4">search_off</span>
                <h3 className="text-xl font-black text-on-surface uppercase">No products found</h3>
                <p className="text-on-surface-variant">Try adjusting your filters or price range.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && filteredProducts.length > 0 && (
            <div className="mt-12 flex justify-center items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-low text-on-surface hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-on-surface hover:bg-slate-100 font-bold">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-on-surface hover:bg-slate-100 font-bold">3</button>
              <span className="mx-2 text-slate-300">...</span>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-low text-on-surface hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default Shop;
