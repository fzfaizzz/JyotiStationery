import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // The strict primary admin email
  const ADMIN_EMAIL = 'admin@jyoti.com';

  useEffect(() => {
    // Load initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      fetchUserProfile(session?.user || null);
    });

    // Listen to changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      fetchUserProfile(session?.user || null);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (authUser) => {
    if (!authUser) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      // If the logged in user matches our admin email, grant admin role.
      const isSuperAdmin = authUser.email?.toLowerCase() === ADMIN_EMAIL;
      
      setUser({
        ...authUser,
        role: isSuperAdmin ? 'admin' : 'customer',
        full_name: authUser.user_metadata?.full_name || (isSuperAdmin ? 'Master Admin' : 'User')
      });
    } catch (error) {
      setUser({ ...authUser, role: 'customer' });
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, fullName) => {
    if (email.toLowerCase() === ADMIN_EMAIL) {
      toast.error('The master admin account can only be configured internally.');
      throw new Error("Cannot register the system admin email.");
    }
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      });
      if (error) throw error;
      toast.success('Enrollment successful!');
      return data;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      // Must connect to real Supabase, even for admin, 
      // so that database CRUD operations don't fail!
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      
      // Auto-create Admin on Supabase if they try to login for the very first time
      if (error && email.toLowerCase() === ADMIN_EMAIL && error.message.toLowerCase().includes('credentials')) {
         try {
           const { data: adminData, error: adminErr } = await supabase.auth.signUp({
             email: ADMIN_EMAIL, password, options: { data: { full_name: 'Master Admin' } }
           });
           if (!adminErr) {
             toast.success('Database initialized with master admin account!');
             return adminData;
           }
         } catch (e) { }
      }

      if (error) throw error;
      toast.success(email.toLowerCase() === ADMIN_EMAIL ? 'Welcome back, Master Admin!' : 'Login successful!');
      return data;
    } catch (error) {
      toast.error('Invalid login credentials.');
      throw error;
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      toast.success('Logged out successfully.');
    } catch (error) {
      toast.error('Error logging out.');
    }
  };

  const updateProfile = async (updates) => {
    try {
      const { data, error } = await supabase.auth.updateUser(updates);
      if (error) throw error;
      
      // Update local state if name changed
      if (updates.data && updates.data.full_name) {
        setUser(prev => ({ ...prev, full_name: updates.data.full_name }));
      }
      return data;
    } catch (error) {
      throw error;
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, loading, signUp, login, logout, updateProfile, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
