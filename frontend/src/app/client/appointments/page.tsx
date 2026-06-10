'use client';

import React, { useState, useEffect } from 'react';
import ClientLayout from '../layout';
import API from '@/lib/api';
import { CreditCard, Calendar, Clock, Loader2 } from 'lucide-react';
import { getGoogleCalendarLink } from '@/lib/utils';

interface Appointment {
  id: number;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  totalAmount: number;
  advancePaymentAmount: number;
  stylist: { name: string };
  service: { name: string } | null;
  salonPackage: { name: string } | null;
}

export default function ClientAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState<number | null>(null);

  const fetchBookings = async () => {
    try {
      const res = await API.get('/appointments/my-bookings');
      setAppointments(res.data);
    } catch (err) {
      console.log('Error loading client booking records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handlePayPending = async (appointment: Appointment) => {
    setPayingId(appointment.id);
    try {
      const txnId = 'TXN-' + Math.floor(Math.random() * 100000000);
      const payload = {
        appointmentId: appointment.id,
        transactionId: txnId,
        paymentGateway: 'STRIPE',
        amount: appointment.advancePaymentAmount
      };
      
      await API.post('/payments/process', payload);
      await fetchBookings();
    } catch (err) {
      console.log('Payment failed');
    } finally {
      setPayingId(null);
    }
  };

  return (
    <ClientLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
          <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Booking History</h2>
          <p className="text-gray-500 text-xs">View all your current, completed, or cancelled salon styling appointments.</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : appointments.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-white/10 rounded-2xl bg-white/5">
            <Calendar size={32} className="text-gray-500 mb-3" />
            <h4 className="text-white font-semibold text-sm mb-1">No Bookings Found</h4>
            <p className="text-gray-400 text-xs max-w-sm">You have not scheduled any appointments yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 uppercase tracking-widest font-semibold">
                  <th className="py-4 px-3">Date / Time</th>
                  <th className="py-4 px-3">Service / Package</th>
                  <th className="py-4 px-3">Stylist</th>
                  <th className="py-4 px-3">Session Total</th>
                  <th className="py-4 px-3">Status</th>
                  <th className="py-4 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {appointments.map((booking) => (
                  <tr key={booking.id} className="hover:bg-white/[0.01]">
                    <td className="py-4 px-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-white font-medium">{booking.appointmentDate}</span>
                        <span className="text-gray-500 text-[10px]">{booking.timeSlot}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <span className="text-white font-medium">
                        {booking.service ? booking.service.name : booking.salonPackage?.name}
                      </span>
                    </td>
                    <td className="py-4 px-3">{booking.stylist.name}</td>
                    <td className="py-4 px-3">
                      <div className="flex flex-col">
                        <span className="text-white font-bold">Rs. {booking.totalAmount.toLocaleString()}</span>
                        <span className="text-[10px] text-gray-500">Deposit: Rs. {booking.advancePaymentAmount.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        booking.status === 'CONFIRMED' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                        booking.status === 'PENDING' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                        booking.status === 'COMPLETED' ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400' :
                        'bg-red-500/10 border border-red-500/20 text-red-400'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {(booking.status === 'CONFIRMED' || booking.status === 'COMPLETED') && (
                          <a
                            href={getGoogleCalendarLink({
                              date: booking.appointmentDate,
                              timeSlot: booking.timeSlot,
                              title: `Belle Hair: ${booking.service ? booking.service.name : booking.salonPackage?.name}`,
                              description: `Stylist: ${booking.stylist.name}\nLocation: 123 Inner Flower Road, Colombo 03, Sri Lanka`
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 text-white font-semibold text-[10px] uppercase tracking-wider transition-all inline-flex items-center gap-1 hover:bg-white/5"
                          >
                            <Calendar size={12} className="text-accent" />
                            <span>Sync Calendar</span>
                          </a>
                        )}
                        {booking.status === 'PENDING' && (
                          <button
                            onClick={() => handlePayPending(booking)}
                            disabled={payingId === booking.id}
                            className="px-4 py-2 rounded-lg bg-white hover:bg-gray-200 text-black font-semibold text-[10px] uppercase tracking-wider transition-all inline-flex items-center gap-1.5 disabled:opacity-50"
                          >
                            {payingId === booking.id ? (
                              <Loader2 size={12} className="animate-spin" />
                            ) : (
                              <CreditCard size={12} />
                            )}
                            <span>Pay Deposit</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ClientLayout>
  );
}
