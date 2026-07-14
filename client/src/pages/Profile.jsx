import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout, isAdmin, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [nameInput, setNameInput] = useState(user?.full_name || '');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    
    const updates = {};
    if (nameInput.trim() !== user?.full_name) {
      updates.data = { full_name: nameInput.trim() };
    }
    
    if (passwordInput) {
      if (passwordInput !== confirmPasswordInput) {
        toast.error("Passwords do not match!");
        return;
      }
      if (passwordInput.length < 6) {
        toast.error("Password must be at least 6 characters.");
        return;
      }
      updates.password = passwordInput;
    }

    if (Object.keys(updates).length === 0) {
      toast("No changes made.", { icon: 'ℹ️' });
      return;
    }

    setLoading(true);
    try {
      await updateProfile(updates);
      toast.success("Profile updated successfully!");
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch (err) {
      toast.error(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-black mb-4">Not Authenticated</h2>
          <button onClick={() => navigate('/auth')} className="px-6 py-3 bg-primary text-white rounded-xl font-bold">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-4 font-body">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary border border-primary/20 shadow-sm">
            <span className="material-symbols-outlined text-4xl">person</span>
          </div>
          <div>
            <h1 className="text-3xl font-black font-headline tracking-tighter italic text-on-surface uppercase">
              {isAdmin ? 'Master Admin' : 'My Account'}
            </h1>
            <p className="text-slate-500 font-bold tracking-widest text-xs uppercase">{user.email}</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/orders" className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-primary/30 transition-all flex items-center gap-4 group">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
               <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">My Orders</h3>
              <p className="text-xs text-slate-400 font-semibold">Track your logistics</p>
            </div>
          </Link>

          {isAdmin && (
            <Link to="/admin" className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-primary/30 transition-all flex items-center gap-4 group">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">admin_panel_settings</span>
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Admin Dashboard</h3>
                <p className="text-xs text-slate-400 font-semibold">System settings</p>
              </div>
            </Link>
          )}
        </div>

        {/* Profile Settings Form */}
        <div className="bg-white border border-slate-200 rounded-[35px] p-8 shadow-sm">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Manage Account</h2>
          
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Full Name</label>
              <input 
                type="text" 
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all placeholder:text-slate-400"
                placeholder="Enter your name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">New Password</label>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all placeholder:text-slate-400"
                  placeholder="Leave blank to keep current"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Confirm Password</label>
                <input 
                  type="password" 
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all placeholder:text-slate-400"
                  placeholder="Re-type new password"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button 
                type="submit" 
                disabled={loading}
                className="px-8 py-4 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? 'Saving...' : 'Save Changes'}
                {!loading && <span className="material-symbols-outlined text-[16px]">save</span>}
              </button>
            </div>
          </form>
        </div>

        {/* Global Action */}
        <div className="pt-8 flex justify-center">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-8 py-4 bg-error/10 text-error rounded-3xl text-xs font-black uppercase tracking-widest hover:bg-error hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Logout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
