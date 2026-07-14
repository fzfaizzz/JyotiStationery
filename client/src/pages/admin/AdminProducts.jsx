import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabaseClient';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({
    id: null,
    name: '',
    price: '',
    category: 'Pens',
    stock: 0,
    description: '',
    image_url: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      toast.error('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredProducts = () => {
    let filtered = products;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (filterCategory !== 'All') {
      filtered = filtered.filter(p => p.category === filterCategory);
    }

    // Sort
    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'stock') {
      filtered.sort((a, b) => a.stock - b.stock);
    }

    return filtered;
  };

  const handleExport = () => {
    const filtered = getFilteredProducts();
    const csv = [
      ['ID', 'Name', 'Category', 'Price', 'Stock', 'Description'].join(','),
      ...filtered.map(p => [
        p.id,
        `"${p.name}"`,
        p.category,
        p.price,
        p.stock,
        `"${p.description || ''}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `products-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Products exported');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading(editMode ? 'Updating asset...' : 'Recording new asset...');
    
    try {
      if (editMode) {
        const { error } = await supabase
          .from('products')
          .update({
            name: currentProduct.name,
            price: parseFloat(currentProduct.price),
            category: currentProduct.category,
            stock: parseInt(currentProduct.stock),
            description: currentProduct.description,
            image_url: currentProduct.image_url
          })
          .eq('id', currentProduct.id);
        if (error) throw error;
        toast.success('Asset synchronized!', { id: loadingToast });
      } else {
        const { error } = await supabase
          .from('products')
          .insert([{
            name: currentProduct.name,
            price: parseFloat(currentProduct.price),
            category: currentProduct.category,
            stock: parseInt(currentProduct.stock),
            description: currentProduct.description,
            image_url: currentProduct.image_url
          }]);
        if (error) throw error;
        toast.success('New asset recorded!', { id: loadingToast });
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error('Operation failed', { id: loadingToast });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Decommission this asset?')) return;
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      toast.success('Asset decommissioned');
      fetchProducts();
    } catch (err) {
      toast.error('Decommissioning failed');
    }
  };

  const openAddModal = () => {
    setEditMode(false);
    setCurrentProduct({
      id: null,
      name: '',
      price: '',
      category: 'Pens',
      stock: 0,
      description: '',
      image_url: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditMode(true);
    setCurrentProduct(p);
    setIsModalOpen(true);
  };

  const filteredProducts = getFilteredProducts();
  const categories = ['All', ...new Set(products.map(p => p.category))];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col min-h-full p-4 md:p-6 space-y-6 w-full max-w-full overflow-hidden">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
          <div>
            <h2 className="text-3xl font-black font-headline text-on-surface tracking-tighter uppercase italic">Inventory Registry</h2>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Asset Management Console • JYOTI STATIONERS</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              className="px-4 py-2.5 bg-slate-100 text-slate-700 text-xs uppercase tracking-widest font-black rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">download</span>
              Export
            </button>
            <button 
              onClick={openAddModal}
              className="px-6 py-2.5 bg-linear-to-br from-primary to-blue-900 text-on-primary text-xs uppercase tracking-widest font-black rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              Add New Asset
            </button>
          </div>
        </header>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-50 p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all"
            />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all appearance-none"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:ring-2 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all appearance-none"
            >
              <option value="recent">Recent</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
              <option value="stock">Low Stock</option>
            </select>
            <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black text-slate-600 flex items-center gap-2">
              <span className="material-symbols-outlined text-base">done_all</span>
              {filteredProducts.length} items
            </div>
          </div>
        </div>

        <div className="bg-white rounded-4xl shadow-sm border border-slate-50 overflow-hidden flex flex-col w-full">
          <div className="overflow-x-auto w-full custom-scrollbar">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-widest text-on-surface-variant font-black">
                <tr>
                  <th className="px-6 py-5">Asset Reference</th>
                  <th className="px-6 py-5">Classification</th>
                  <th className="px-6 py-5 text-center">Price Index</th>
                  <th className="px-6 py-5">Stock Level</th>
                  <th className="px-6 py-5 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl p-1.5 overflow-hidden flex items-center justify-center border border-slate-200">
                          <img alt={p.name} className="w-full h-full object-contain mix-blend-multiply" src={p.image_url || 'https://via.placeholder.com/150'} />
                        </div>
                        <div>
                          <p className="text-xs font-black text-on-surface uppercase tracking-tighter">{p.name}</p>
                          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-40">UUID: {p.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-black uppercase tracking-widest border border-slate-200">{p.category}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-xs font-black text-on-surface italic">₹{p.price.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${p.stock < 10 ? 'bg-error animate-pulse' : 'bg-primary'}`}></div>
                        <span className={`text-xs font-black uppercase tracking-tighter ${p.stock < 10 ? 'text-error' : 'text-primary'}`}>{p.stock} Units</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEditModal(p)} className="p-2 text-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-all">
                          <span className="material-symbols-outlined text-lg">edit_note</span>
                        </button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-error bg-error/5 hover:bg-error/10 rounded-xl transition-all">
                          <span className="material-symbols-outlined text-lg">delete_sweep</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edit/Add Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-xl rounded-[2rem] md:rounded-4xl shadow-2xl overflow-y-auto max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200 custom-scrollbar">
              <div className="px-8 py-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-black font-headline uppercase tracking-tighter italic">{editMode ? 'Edit Asset' : 'New Asset Documentation'}</h3>
                  <p className="text-xs font-black text-on-surface-variant uppercase tracking-widest opacity-40">Inventory Management Protocol</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-full hover:bg-slate-200 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-slate-400">close</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-4 md:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant pl-1">Identification</label>
                    <input
                      required
                      className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-3 text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all"
                      placeholder="Asset Name"
                      value={currentProduct.name}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant pl-1">Sector</label>
                    <select
                      className="w-full bg-slate-50 border border-transparent rounded-2xl px-4 py-3 text-xs font-black uppercase tracking-wider focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all appearance-none"
                      value={currentProduct.category}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                    >
                      <option>Pens</option>
                      <option>Notebooks</option>
                      <option>School Kits</option>
                      <option>Office</option>
                      <option>Books</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant pl-1">Valuation (₹)</label>
                    <input
                      required
                      type="number"
                      className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-3 text-xs font-black italic focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all"
                      placeholder="0.00"
                      value={currentProduct.price}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant pl-1">Available Units</label>
                    <input
                      required
                      type="number"
                      className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-3 text-xs font-black focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all"
                      placeholder="0"
                      value={currentProduct.stock}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, stock: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant pl-1">Image Asset Link</label>
                  <input
                    className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-3 text-xs font-medium focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all"
                    placeholder="https://..."
                    value={currentProduct.image_url}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, image_url: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant pl-1">Specifications</label>
                  <textarea
                    className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-3 text-xs font-medium h-24 focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all resize-none"
                    placeholder="Technical details, materials, SKU specifications..."
                    value={currentProduct.description}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-500 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-slate-200 transition-all">Cancel</button>
                  <button type="submit" className="flex-2 py-4 bg-linear-to-br from-primary to-blue-900 text-on-primary text-xs font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">Confirm Acquisition</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
  );
};

export default AdminProducts;
