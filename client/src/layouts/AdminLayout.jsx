import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { Menu } from 'lucide-react';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background text-on-surface font-body overflow-hidden">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between bg-white/95 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-1.5 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Menu size={20} />
          </button>
          <span className="text-sm font-black tracking-tighter text-blue-900 uppercase font-headline">Ops Center</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary to-primary-container flex items-center justify-center text-[10px] font-black text-white shadow-sm">JS</div>
      </div>

      <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <div className="flex-1 w-full min-w-0 h-[calc(100vh-65px)] md:h-screen overflow-y-auto custom-scrollbar relative">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
