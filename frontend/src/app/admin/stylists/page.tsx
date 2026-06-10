'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { Plus, Edit2, Trash2, Loader2 } from 'lucide-react';

interface Stylist {
  id: number;
  name: string;
  experienceYears: number;
  specialty: string;
  profileImageUrl: string;
  availabilitySchedule: string;
  active: boolean;
}

export default function AdminStylists() {
  const [stylists, setStylists] = useState<Stylist[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [experienceYears, setExperienceYears] = useState(5);
  const [specialty, setSpecialty] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState('/images/stylists/default.jpg');
  const [availabilitySchedule, setAvailabilitySchedule] = useState('{"Monday": ["09:00 AM - 05:00 PM"]}');
  const [active, setActive] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchStylists = async () => {
    try {
      const res = await API.get('/stylists');
      setStylists(res.data);
    } catch (err) {
      console.log('Error reading stylists data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStylists();
  }, []);

  const handleEditClick = (item: Stylist) => {
    setEditingId(item.id);
    setName(item.name);
    setExperienceYears(item.experienceYears);
    setSpecialty(item.specialty);
    setProfileImageUrl(item.profileImageUrl);
    setAvailabilitySchedule(item.availabilitySchedule);
    setActive(item.active);
    setShowForm(true);
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name, experienceYears, specialty, profileImageUrl, availabilitySchedule, active };
      if (editingId) {
        await API.put(`/stylists/${editingId}`, payload);
      } else {
        await API.post('/stylists', payload);
      }
      fetchStylists();
      resetForm();
    } catch (err) {
      console.log('Error updating stylist profile');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Deactivate this stylist? Clients will no longer see them as available.')) {
      try {
        await API.delete(`/stylists/${id}`);
        fetchStylists();
      } catch (err) {
        console.log('Error deactivating stylist');
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setExperienceYears(5);
    setSpecialty('');
    setProfileImageUrl('/images/stylists/default.jpg');
    setAvailabilitySchedule('{"Monday": ["09:00 AM - 05:00 PM"]}');
    setActive(true);
    setShowForm(false);
  };

  return (
    <AdminLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex justify-between items-center pb-4 border-b border-white/5">
          <div className="flex flex-col gap-1">
            <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Stylists Registry</h2>
            <p className="text-gray-500 text-xs">Manage active stylists, experience logs, specialties, and schedule metadata.</p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
            >
              <Plus size={14} />
              <span>Add Stylist</span>
            </button>
          )}
        </div>

        {/* CRUD Form */}
        {showForm && (
          <form onSubmit={handleCreateOrUpdate} className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider">
              {editingId ? 'Edit Stylist Profile' : 'Register New Stylist'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Full Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2.5 glass-input text-xs" 
                  placeholder="Elena Rostova"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Specialty Tag</label>
                <input 
                  type="text" 
                  value={specialty} 
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="px-3 py-2.5 glass-input text-xs" 
                  placeholder="Balayage & Coloring"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Experience (Years)</label>
                <input 
                  type="number" 
                  value={experienceYears} 
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="px-3 py-2.5 glass-input text-xs" 
                  min={0}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Profile Image URL</label>
                <input 
                  type="text" 
                  value={profileImageUrl} 
                  onChange={(e) => setProfileImageUrl(e.target.value)}
                  className="px-3 py-2.5 glass-input text-xs"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Weekly Schedule (JSON Format)</label>
              <textarea 
                value={availabilitySchedule} 
                onChange={(e) => setAvailabilitySchedule(e.target.value)}
                className="px-3 py-2.5 glass-input text-xs h-16 font-mono" 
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
              <span className="text-xs text-gray-400 font-medium">Show as booking option (Active)</span>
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
                Save Stylist
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stylists.map((item) => (
              <div key={item.id} className="glass-panel p-5 rounded-2xl flex flex-col gap-3 justify-between border-white/5">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs text-white">
                    {item.name[0]}
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                    item.active ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}>
                    {item.active ? 'Active' : 'Deactive'}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                  <span className="text-[10px] text-gray-500 block mt-0.5">{item.experienceYears} Years Experience</span>
                  <span className="text-[10px] text-accent uppercase tracking-widest font-semibold block mt-1">{item.specialty}</span>
                </div>
                <div className="flex justify-end gap-2 pt-3 border-t border-white/5 mt-2">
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
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
