'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { Calendar, User, Clock, Check, X, UserPlus, RefreshCw, Loader2 } from 'lucide-react';

interface Appointment {
  id: number;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  totalAmount: number;
  advancePaymentAmount: number;
  user: { firstName: string; lastName: string; email: string };
  stylist: { id: number; name: string };
  service: { name: string } | null;
  salonPackage: { name: string } | null;
}

interface Stylist {
  id: number;
  name: string;
}

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stylists, setStylists] = useState<Stylist[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStylistMap, setSelectedStylistMap] = useState<{ [key: number]: number }>({});
  
  // Reschedule state
  const [rescheduleId, setRescheduleId] = useState<number | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newSlot, setNewSlot] = useState('');

  const fetchBookings = async () => {
    try {
      const appointmentsRes = await API.get('/appointments/all');
      setAppointments(appointmentsRes.data);
      
      const stylistsRes = await API.get('/stylists?activeOnly=true');
      setStylists(stylistsRes.data);
    } catch (err) {
      console.log('Error reading bookings logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await API.put(`/appointments/${id}/status`, { status });
      fetchBookings();
    } catch (err) {
      console.log('Error updating status');
    }
  };

  const handleStylistAssign = async (id: number) => {
    const stylistId = selectedStylistMap[id];
    if (!stylistId) return;

    try {
      await API.put(`/appointments/${id}/assign-stylist`, { stylistId });
      alert('Stylist assigned successfully!');
      fetchBookings();
    } catch (err) {
      console.log('Error assigning stylist');
    }
  };

  const handleRescheduleSubmit = async (id: number) => {
    if (!newDate || !newSlot) return;
    try {
      await API.put(`/appointments/${id}/reschedule`, { date: newDate, timeSlot: newSlot });
      alert('Appointment rescheduled successfully!');
      setRescheduleId(null);
      setNewDate('');
      setNewSlot('');
      fetchBookings();
    } catch (err) {
      alert('Stylist is already booked for this rescheduled slot. Choose another time.');
    }
  };

  return (
    <AdminLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
          <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Appointment Manager</h2>
          <p className="text-gray-500 text-xs">Moderate client reservations, reassign stylist specialists, approve payments, or reschedule.</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-xs">
            No appointments currently recorded in the database.
          </div>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 uppercase tracking-widest font-semibold">
                  <th className="py-4 px-3">Date / Time</th>
                  <th className="py-4 px-3">Client details</th>
                  <th className="py-4 px-3">Service item</th>
                  <th className="py-4 px-3">Stylist</th>
                  <th className="py-4 px-3">Status</th>
                  <th className="py-4 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {appointments.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.01]">
                    <td className="py-4 px-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-white font-medium">{item.appointmentDate}</span>
                        <span className="text-gray-500 text-[10px]">{item.timeSlot}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <div className="flex flex-col">
                        <span className="text-white font-medium">{item.user.firstName} {item.user.lastName}</span>
                        <span className="text-gray-500 text-[10px]">{item.user.email}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <span className="text-white font-medium">
                        {item.service ? item.service.name : item.salonPackage?.name}
                      </span>
                    </td>
                    <td className="py-4 px-3">
                      <div className="flex flex-col gap-2">
                        <span className="text-white font-medium">{item.stylist.name}</span>
                        
                        {/* Assign Stylist Control */}
                        {item.status !== 'COMPLETED' && item.status !== 'CANCELLED' && (
                          <div className="flex items-center gap-1.5 mt-1">
                            <select
                              value={selectedStylistMap[item.id] || ''}
                              onChange={(e) => setSelectedStylistMap({ ...selectedStylistMap, [item.id]: Number(e.target.value) })}
                              className="bg-zinc-900 border border-white/10 text-[10px] text-white rounded p-1"
                            >
                              <option value="">Reassign...</option>
                              {stylists.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                            <button
                              onClick={() => handleStylistAssign(item.id)}
                              className="p-1 rounded bg-white/5 hover:bg-white/10 text-white border border-white/10"
                              title="Assign Stylist"
                            >
                              <UserPlus size={10} />
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        item.status === 'CONFIRMED' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                        item.status === 'PENDING' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                        item.status === 'COMPLETED' ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400' :
                        'bg-red-500/10 border border-red-500/20 text-red-400'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="flex justify-end gap-2">
                        {item.status === 'PENDING' && (
                          <button
                            onClick={() => handleStatusChange(item.id, 'CONFIRMED')}
                            className="p-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all"
                            title="Approve Booking"
                          >
                            <Check size={14} />
                          </button>
                        )}
                        {item.status === 'CONFIRMED' && (
                          <button
                            onClick={() => handleStatusChange(item.id, 'COMPLETED')}
                            className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all"
                            title="Set Completed"
                          >
                            <Check size={14} />
                          </button>
                        )}
                        {item.status !== 'CANCELLED' && item.status !== 'COMPLETED' && (
                          <>
                            <button
                              onClick={() => setRescheduleId(rescheduleId === item.id ? null : item.id)}
                              className="p-1.5 rounded-lg bg-zinc-900 border border-white/10 text-white hover:bg-white/5 transition-all"
                              title="Reschedule Appointment"
                            >
                              <RefreshCw size={14} />
                            </button>
                            <button
                              onClick={() => handleStatusChange(item.id, 'CANCELLED')}
                              className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
                              title="Cancel Booking"
                            >
                              <X size={14} />
                            </button>
                          </>
                        )}
                      </div>

                      {/* Reschedule Inline Panel */}
                      {rescheduleId === item.id && (
                        <div className="flex flex-col gap-2 mt-4 text-left p-3 bg-white/5 rounded-xl border border-white/5 max-w-xs ml-auto">
                          <span className="text-[10px] text-white font-semibold uppercase tracking-wider">Select Reschedule Slots</span>
                          <input 
                            type="date" 
                            value={newDate} 
                            onChange={(e) => setNewDate(e.target.value)} 
                            className="bg-zinc-900 border border-white/10 text-[10px] text-white p-1.5 rounded"
                          />
                          <select 
                            value={newSlot} 
                            onChange={(e) => setNewSlot(e.target.value)}
                            className="bg-zinc-900 border border-white/10 text-[10px] text-white p-1.5 rounded"
                          >
                            <option value="">Choose time...</option>
                            <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                            <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                            <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                            <option value="01:00 PM - 02:00 PM">01:00 PM - 02:00 PM</option>
                            <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                          </select>
                          <button
                            onClick={() => handleRescheduleSubmit(item.id)}
                            className="py-1 rounded bg-white text-black font-bold text-[10px] uppercase tracking-wider"
                          >
                            Confirm Reschedule
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
