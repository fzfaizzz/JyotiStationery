import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabaseClient';
import toast from 'react-hot-toast';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCustomers(data || []);
    } catch (err) {
      toast.error('Failed to sync customer list');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredCustomers = () => {
    let filtered = customers;

    // Filter by search
    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'name') {
      filtered.sort((a, b) => (a.full_name || '').localeCompare(b.full_name || ''));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    }

    return filtered;
  };

  const handleExport = () => {
    const filtered = getFilteredCustomers();
    const csv = [
      ['ID', 'Name', 'Email', 'Role', 'Joined Date'].join(','),
      ...filtered.map(c => [
        c.id,
        `"${c.full_name || 'N/A'}"`,
        c.email || 'N/A',
        c.role || 'customer',
        new Date(c.created_at).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `customers-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Customers exported');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col min-h-screen p-4 md:p-6 space-y-6 w-full max-w-full overflow-hidden">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
          <div>
            <h2 className="text-3xl font-black font-headline text-on-surface tracking-tighter uppercase italic">Customer Directory</h2>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Manage user accounts • JYOTI STATIONERS</p>
          </div>
          <button
            onClick={handleExport}
            className="px-4 py-2.5 bg-slate-100 text-slate-700 text-xs uppercase tracking-widest font-black rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">download</span>
            Export
          </button>
        </header>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-50 p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all appearance-none"
            >
              <option value="recent">Most Recent</option>
              <option value="name">Name (A-Z)</option>
              <option value="oldest">Oldest First</option>
            </select>
            <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black text-slate-600 flex items-center gap-2">
              <span className="material-symbols-outlined text-base">people</span>
              {getFilteredCustomers().length} customers
            </div>
          </div>
        </div>

        <div className="bg-white rounded-4xl shadow-sm border border-slate-50 overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-[9px] uppercase tracking-[0.2em] text-on-surface-variant font-black">
                <tr>
                  <th className="px-6 py-5">Full Name</th>
                  <th className="px-6 py-5">Email Address</th>
                  <th className="px-6 py-5">Joined Date</th>
                  <th className="px-6 py-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {getFilteredCustomers().map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden flex items-center justify-center bg-slate-100 p-0.5">
                           <img src={c.avatar_url || `https://ui-avatars.com/api/?name=${c.full_name}`} alt={c.full_name} className="w-full h-full object-cover rounded-full" />
                        </div>
                        <div>
                          <p className="text-[11px] font-black text-on-surface uppercase tracking-tighter">{c.full_name}</p>
                          <p className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest opacity-40">UUID: {c.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[10px] font-black text-on-surface-variant lowercase tracking-tight">{c.email}</p>
                    </td>
                    <td className="px-6 py-4 font-black text-[9px] uppercase tracking-widest text-slate-400">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                       <span className="px-3 py-1.5 bg-primary/5 text-primary text-[9px] font-black uppercase tracking-widest rounded-xl border border-primary/20">Verified</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
  );
};

export default AdminCustomers;
