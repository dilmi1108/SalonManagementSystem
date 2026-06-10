'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { Plus, Edit2, Trash2, Loader2, ArrowRight, Upload } from 'lucide-react';
import { getImageUrl } from '@/lib/utils';

interface Service {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  imageUrl: string;
  active: boolean;
}

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [price, setPrice] = useState(1000);
  const [imageUrl, setImageUrl] = useState('/images/services/default.jpg');
  const [active, setActive] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await API.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setImageUrl(res.data.url);
    } catch (err) {
      console.log('Error uploading image:', err);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await API.get('/services');
      setServices(res.data);
    } catch (err) {
      console.log('Error reading services metadata');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleEditClick = (item: Service) => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setDurationMinutes(item.durationMinutes);
    setPrice(item.price);
    setImageUrl(item.imageUrl);
    setActive(item.active);
    setShowForm(true);
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name, description, durationMinutes, price, imageUrl, active };
      if (editingId) {
        await API.put(`/services/${editingId}`, payload);
      } else {
        await API.post('/services', payload);
      }
      fetchServices();
      resetForm();
    } catch (err) {
      console.log('Error creating/updating service item');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Deactivate this service? It will no longer show in the client booking wizard.')) {
      try {
        await API.delete(`/services/${id}`);
        fetchServices();
      } catch (err) {
        console.log('Delete service item error');
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setDurationMinutes(45);
    setPrice(1000);
    setImageUrl('/images/services/default.jpg');
    setActive(true);
    setShowForm(false);
  };

  return (
    <AdminLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex justify-between items-center pb-4 border-b border-white/5">
          <div className="flex flex-col gap-1">
            <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Service Catalogue</h2>
            <p className="text-gray-500 text-xs">Expose or disable hair haircuts, custom colorings, or styling options.</p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
            >
              <Plus size={14} />
              <span>Add Service</span>
            </button>
          )}
        </div>

        {/* Form Overlay/Display */}
        {showForm && (
          <form onSubmit={handleCreateOrUpdate} className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider">
              {editingId ? 'Edit Service Details' : 'Create New Service Option'}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Service Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2.5 glass-input text-xs" 
                  placeholder="Hair Washing"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Pricing (Rs.)</label>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Duration (Minutes)</label>
                <input 
                  type="number" 
                  value={durationMinutes} 
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="px-3 py-2.5 glass-input text-xs" 
                  min={5}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Service Image</label>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex-shrink-0 flex items-center justify-center">
                    {uploading ? (
                      <Loader2 className="animate-spin text-white" size={18} />
                    ) : (
                      <img 
                        src={getImageUrl(imageUrl)} 
                        alt="Service Preview" 
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-1 w-full">
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={imageUrl} 
                        onChange={(e) => setImageUrl(e.target.value)}
                        className="px-3 py-2.5 glass-input text-xs flex-grow"
                        placeholder="/images/services/default.jpg"
                      />
                      <label className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer bg-white/5 hover:bg-white/10 flex-shrink-0">
                        <Upload size={14} />
                        <span>Upload</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handleImageUpload} 
                          className="hidden" 
                          disabled={uploading}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                className="px-3 py-2.5 glass-input text-xs h-20" 
                placeholder="Brief summary..."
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
              <span className="text-xs text-gray-400 font-medium">Show in booking list (Active)</span>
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
                Save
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
            {services.map((item) => (
              <div key={item.id} className="glass-panel p-5 rounded-2xl flex flex-col gap-3 justify-between border-white/5">
                <div className="flex gap-4">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex-shrink-0">
                    <img 
                      src={getImageUrl(item.imageUrl)} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col flex-grow gap-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                        <span className="text-[10px] text-gray-500 block mt-0.5">{item.durationMinutes} Minutes</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                        item.active ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'
                      }`}>
                        {item.active ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed mt-1">{item.description}</p>
                  </div>
                </div>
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
