'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { Plus, Edit2, Trash2, Loader2 } from 'lucide-react';

interface SalonPackage {
  id: number;
  name: string;
  description: string;
  price: number;
  active: boolean;
}

export default function AdminPackages() {
  const [packages, setPackages] = useState<SalonPackage[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(3000);
  const [active, setActive] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchPackages = async () => {
    try {
      const res = await API.get('/packages');
      setPackages(res.data);
    } catch (err) {
      console.log('Error reading packages logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleEditClick = (item: SalonPackage) => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setPrice(item.price);
    setActive(item.active);
    setShowForm(true);
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name, description, price, active };
      if (editingId) {
        await API.put(`/packages/${editingId}`, payload);
      } else {
        await API.post('/packages', payload);
      }
      fetchPackages();
      resetForm();
    } catch (err) {
      console.log('Error updating package');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Deactivate this package bundle? It will no longer show in client wizard.')) {
      try {
        await API.delete(`/packages/${id}`);
        fetchPackages();
      } catch (err) {
        console.log('Error deleting package item');
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setPrice(3000);
    setActive(true);
    setShowForm(false);
  };

  return (
    <AdminLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex justify-between items-center pb-4 border-b border-white/5">
          <div className="flex flex-col gap-1">
            <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Package Bundles</h2>
            <p className="text-gray-500 text-xs">Bundle hair cuts, colors, and treatments into special session pricing.</p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
            >
              <Plus size={14} />
              <span>Add Package</span>
            </button>
          )}
        </div>

        {/* CRUD Form */}
        {showForm && (
          <form onSubmit={handleCreateOrUpdate} className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider">
              {editingId ? 'Edit Package Details' : 'Create New Multi-Service Package'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Package Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2.5 glass-input text-xs" 
                  placeholder="Bridal Glow Pack"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Price (Rs.)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="px-3 py-2.5 glass-input text-xs" 
                  min={1}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                className="px-3 py-2.5 glass-input text-xs h-20" 
                placeholder="List services included..."
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={active} 
                onChange={(e) => setActive(e.target.checked)}
                className="rounded border-white/10"
              />
              <span className="text-xs text-gray-400 font-medium">Active (Visible to Clients)</span>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                type="button" 
                onClick={resetForm}
                className="px-4 py-2 border border-white/10 hover:border-white/20 text-white font-semibold text-[10px] uppercase tracking-wider rounded-lg transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-6 py-2 bg-white hover:bg-gray-200 text-black font-semibold text-[10px] uppercase tracking-wider rounded-lg transition-all"
              >
                Save Package
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {packages.map((item) => (
              <div key={item.id} className="glass-panel p-5 rounded-2xl flex flex-col gap-3 justify-between border-white/5">
                <div className="flex justify-between items-start">
                  <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                    item.active ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}>
                    {item.active ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                  <span className="text-white font-bold text-sm">Rs. {item.price.toLocaleString()}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="p-1.5 rounded-lg bg-zinc-900 border border-white/10 text-white hover:bg-white/5 transition-all"
                    >
                      <Edit2 size={12} />
                    </button>
                    {item.active && (
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:text-red-300 transition-all"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
