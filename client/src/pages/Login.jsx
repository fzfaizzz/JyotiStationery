import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Identification and Passcode are mandatory.');
      return;
    }

    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Access Granted. Welcome back, ${user.name}.`);
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      toast.error('Authentication failed. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-body">
      <Navbar />
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 bg-linear-to-b from-blue-50 to-white">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-primary font-headline uppercase tracking-tighter mb-2 italic">
               Login
            </h2>
            <p className="text-sm text-slate-500 font-medium tracking-tight">
               Access your Jyoti Stationers account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Identification</label>
              <input 
                type="email" 
                placeholder="name@jyotistationers.com"
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm font-bold text-slate-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Passcode</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm font-bold text-slate-900"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4.5 bg-primary text-white font-black rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 cursor-pointer disabled:opacity-50"
            >
              <span className="uppercase tracking-[0.2em] text-xs font-black">
                {loading ? 'Verifying...' : 'Authorize Access'}
              </span>
            </button>
          </form>

          <div className="mt-10 text-center pt-8 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
              Don't have an account? 
              <Link to="/auth" className="ml-2 text-primary font-black uppercase hover:underline">
                Register Here
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
