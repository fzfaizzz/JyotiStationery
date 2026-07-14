import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
  return (
    <div className="bg-background min-h-screen font-body selection:bg-primary-fixed selection:text-on-primary-fixed flex flex-col">
      <Navbar />
      <div className="flex-1 pb-16 lg:pb-0">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
