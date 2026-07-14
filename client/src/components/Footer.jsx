import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 w-full border-t border-outline-variant/30 mt-20 pb-20 lg:pb-0">
      <div className="flex flex-col md:flex-row justify-between items-start px-8 py-16 gap-12 max-w-screen-2xl mx-auto">
        {/* Brand Info */}
        <div className="max-w-xs">
          <span className="text-sm font-black text-primary  uppercase tracking-widest block mb-4 font-headline">
            JYOTI STATIONERS
          </span>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-body">
            Your dedicated partner in knowledge and creativity since 1995. Supplying premium tools to institutions and professionals across the nation.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 flex-1">
          <div>
            <h5 className="font-headline font-bold text-on-surface mb-6 text-sm uppercase tracking-wider">Quick Links</h5>
            <ul className="flex flex-col gap-3">
              <li><Link to="/about" className="text-xs text-slate-500 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/shop" className="text-xs text-slate-500 hover:text-primary transition-colors">Premium Collection</Link></li>
              <li><Link to="/bulk-orders" className="text-xs text-slate-500 hover:text-primary transition-colors">Bulk Orders</Link></li>
              <li><Link to="/contact" className="text-xs text-slate-500 hover:text-primary transition-colors">Contact Support</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline font-bold text-on-surface mb-6 text-sm uppercase tracking-wider">Customer Care</h5>
            <ul className="flex flex-col gap-3">
              <li><Link to="/orders" className="text-xs text-slate-500 hover:text-primary transition-colors">Track Your Order</Link></li>
              <li><Link to="/returns" className="text-xs text-slate-500 hover:text-primary transition-colors">Return Policy</Link></li>
              <li><Link to="/shipping" className="text-xs text-slate-500 hover:text-primary transition-colors">Shipping FAQs</Link></li>
              <li><Link to="/privacy" className="text-xs text-slate-500 hover:text-primary transition-colors">Privacy & Terms</Link></li>
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h5 className="font-headline font-bold text-on-surface mb-6 text-sm uppercase tracking-wider">Visit Our Hub</h5>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <p className="text-xs text-slate-500 leading-relaxed">
                  Main Market, Knowledge Hub Sector 12,<br/>City Center, PIN 401107
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <p className="text-xs font-bold text-primary">+91 98765 43210</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <p className="text-xs text-slate-500">support@jyotistationers.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="px-8 py-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4 max-w-screen-2xl mx-auto">
        <p className="text-xs text-slate-400 font-label">© 2024 JYOTI STATIONERS. All rights reserved.</p>
        <div className="flex gap-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
          <span className="material-symbols-outlined text-2xl">payments</span>
          <span className="material-symbols-outlined text-2xl">credit_card</span>
          <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
