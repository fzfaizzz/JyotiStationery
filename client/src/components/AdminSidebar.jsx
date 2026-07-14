import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { X } from 'lucide-react';

const AdminSidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: 'dashboard' },
    { name: 'Inventory', path: '/admin/products', icon: 'inventory_2' },
    { name: 'Orders', path: '/admin/orders', icon: 'receipt_long' },
    { name: 'Customers', path: '/admin/customers', icon: 'group' },
    { name: 'Analytics', path: '/admin/analytics', icon: 'analytics' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden animate-in fade-in transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div 
        className={`w-64 bg-white dark:bg-slate-900 min-h-screen border-r border-slate-100 dark:border-slate-800 flex flex-col p-6 ambient-shadow z-50 fixed md:sticky top-0 h-screen transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="mb-10 px-2 flex justify-between items-start">
          <div>
            <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-black tracking-tighter text-blue-900 dark:text-blue-100 uppercase font-headline">
              JYOTI ADMIN
            </Link>
            <p className="text-[8px] font-black text-primary uppercase tracking-[0.2em] mt-1 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary animate-pulse"></span>
                Ops Center v2.4
            </p>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-2 -mr-2">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 pl-4">Management</span>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive ? 'bg-linear-to-br from-primary to-blue-800 text-white shadow-lg shadow-primary/20 scale-[1.02]' : 'text-slate-500 hover:bg-slate-50 hover:text-blue-900'}`}
              >
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-primary transition-colors'}`} style={isActive ? {fontVariationSettings: "'FILL' 1"} : {}}>
                  {item.icon}
                </span>
                <span className="font-bold text-xs uppercase tracking-wider">{item.name}</span>
                {isActive && <span className="ml-auto w-1 h-1 rounded-full bg-white shadow-sm"></span>}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-50 shrink-0">
          <button 
            onClick={() => {
              logout();
              setIsOpen(false);
            }} 
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-50 text-error font-black uppercase tracking-widest text-[9px] hover:bg-error hover:text-white transition-all shadow-sm group"
          >
            <span className="material-symbols-outlined text-sm group-hover:rotate-180 transition-transform duration-500">logout</span>
            Terminate
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;
