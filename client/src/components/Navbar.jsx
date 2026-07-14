import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  LogOut, 
  Shield, 
  LayoutDashboard, 
  ShoppingBag,
  History,
  ChevronDown,
  Menu,
  X,
  Search,
  Home,
  Package,
  Receipt,
  UserCircle
} from 'lucide-react';

const Navbar = () => {
  const { cart } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Lock scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMenuOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="bg-slate-50/95 backdrop-blur-md shadow-sm sticky top-0 z-50 w-full border-b border-slate-100/50 glass-nav font-body">
        <nav className="flex justify-between items-center px-4 md:px-6 py-2.5 w-full max-w-screen-2xl mx-auto">
          {/* Logo & Desktop Search */}
          <div className="flex items-center gap-4 lg:gap-6">
            <Link to="/" className="text-sm md:text-lg font-black text-primary font-headline tracking-tighter uppercase italic whitespace-nowrap">
              JYOTI STATIONERS
            </Link>
            
            {/* Desktop Search Bar */}
            <form onSubmit={handleSearch} className={`hidden lg:flex items-center bg-slate-100 rounded-xl px-3 py-1.5 w-96 group transition-all duration-300 ${isSearchFocused ? 'ring-2 ring-primary/10 bg-white shadow-sm' : ''}`}>
              <Search size={18} className="text-slate-400" />
              <input 
                className="bg-transparent border-none focus:ring-0 outline-none text-[11px] w-full placeholder:text-slate-400 font-bold uppercase tracking-wider ml-2" 
                placeholder="Search for products..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <button type="submit" className="ml-2 bg-primary text-white px-4 py-1.5 rounded-lg hover:bg-blue-800 transition-colors hidden lg:block text-[10px] font-black uppercase tracking-widest shadow-md shadow-primary/20">
                Search
              </button>
            </form>
          </div>

          {/* Desktop & Mobile Actions */}
          <div className="flex items-center gap-2 md:gap-6">
            <div className="hidden lg:flex items-center gap-5 font-headline font-black text-[10px] uppercase tracking-widest">
              <Link 
                to="/" 
                className={`${isActive('/') ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-primary'} pb-0.5 transition-all`}
              >
                Home
              </Link>
              <Link 
                to="/shop" 
                className={`${isActive('/shop') ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-primary'} pb-0.5 transition-all`}
              >
                Shop
              </Link>
              <Link 
                to="/about" 
                className={`${isActive('/about') ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-primary'} pb-0.5 transition-all`}
              >
                About
              </Link>
            </div>

            <div className="flex items-center gap-1 md:gap-3 lg:border-l lg:border-slate-200 lg:pl-6">
              {/* Desktop Cart */}
              <Link to="/cart" className="hidden lg:flex relative group text-slate-600 hover:text-primary transition-all p-2 md:p-1.5 hover:bg-slate-50 rounded-lg">
                <ShoppingBag size={20} />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 lg:top-0 lg:right-0 bg-primary text-on-primary text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-black">
                    {cart.length}
                  </span>
                )}
              </Link>

              {/* Mobile Hamburger Toggle (Right Side) */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-slate-600 hover:text-primary transition-colors"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
              
              <div className="hidden lg:block">
                {user ? (
                  <Link 
                    to="/profile"
                    className="flex items-center gap-2 p-1 bg-white border border-slate-100 rounded-xl hover:shadow-md transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
                      {user.image ? (
                        <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        <UserCircle size={18} />
                      )}
                    </div>
                  </Link>
                ) : (
                  <Link to="/auth" className="text-slate-600 hover:text-primary transition-all p-1.5 hover:bg-slate-50 rounded-lg flex items-center gap-1.5 group">
                    <User size={20} className="group-hover:scale-110 transition-transform" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-xl font-black text-primary font-headline italic uppercase tracking-tighter">Menu</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                    <X size={24} />
                  </button>
                </div>

                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="mb-8">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400 uppercase tracking-widest"
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </form>

                {/* Nav Links */}
                <nav className="flex-1 space-y-2">
                  <Link 
                    to="/" 
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isActive('/') ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <Home size={20} />
                    <span className="text-xs font-black uppercase tracking-[0.2em]">Home</span>
                  </Link>
                  <Link 
                    to="/shop" 
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isActive('/shop') ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <Package size={20} />
                    <span className="text-xs font-black uppercase tracking-[0.2em]">Shop Collection</span>
                  </Link>
                  <Link 
                    to="/orders" 
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isActive('/orders') ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <Receipt size={20} />
                    <span className="text-xs font-black uppercase tracking-[0.2em]">My Orders</span>
                  </Link>
                  <Link 
                    to="/profile" 
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isActive('/profile') ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <UserCircle size={20} />
                    <span className="text-xs font-black uppercase tracking-[0.2em]">Account Settings</span>
                  </Link>
                </nav>

                <div className="pt-6 border-t border-slate-100 italic">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">JYOTI STATIONERS • v2.0</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
