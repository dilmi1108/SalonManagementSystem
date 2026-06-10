'use client';

import React, { useState, useEffect } from 'react';
import ClientLayout from '../layout';
import API from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { Calendar, CreditCard, Award, Bell, Check, AlertCircle, User, MapPin } from 'lucide-react';
import Link from 'next/link';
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

interface Notification {
  id: number;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function ClientDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const appointmentsRes = await API.get('/appointments/my-bookings');
        setAppointments(appointmentsRes.data);
        
        // Mock notification data for rendering
        setNotifications([
          { 
            id: 1, 
            title: 'Welcome to Belle Hair!', 
            message: `Hi ${user?.firstName}, thank you for registering with Belle Hair salon! You can now book premium appointments online.`,
            isRead: false,
            createdAt: 'Just now'
          }
        ]);
      } catch (err) {
        console.log('Error fetching client dashboard metrics');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user]);

  // Find the next upcoming confirmed or pending appointment
  const upcomingAppointment = appointments
    .filter(a => a.status === 'CONFIRMED' || a.status === 'PENDING')
    .sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime())[0];

  return (
    <ClientLayout>
      <div className="flex flex-col gap-6">
        {/* Header Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white">
              <Award size={22} />
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-[10px] uppercase tracking-wider">Loyalty Rewards</span>
              <span className="text-white font-bold text-lg">{user?.loyaltyPoints} Points</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white">
              <Calendar size={22} />
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-[10px] uppercase tracking-wider">Bookings</span>
              <span className="text-white font-bold text-lg">{appointments.length} Total</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white">
              <CreditCard size={22} />
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-[10px] uppercase tracking-wider">Pending Payments</span>
              <span className="text-white font-bold text-lg">
                {appointments.filter(a => a.status === 'PENDING').length} Booking(s)
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Upcoming Card */}
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-glow opacity-50 z-0 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-white text-xl font-bold font-serif tracking-wide">Your Upcoming Session</h2>
              <p className="text-gray-500 text-xs">Ready for your transformation? Here is your next visit details.</p>
            </div>

            {upcomingAppointment ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="flex flex-col gap-3">
                  <span className={`w-fit px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    upcomingAppointment.status === 'CONFIRMED' 
                      ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
                      : 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400'
                  }`}>
                    {upcomingAppointment.status}
                  </span>
                  <h3 className="text-white font-bold font-serif text-2xl tracking-wide">
                    {upcomingAppointment.service ? upcomingAppointment.service.name : upcomingAppointment.salonPackage?.name}
                  </h3>
                  <div className="flex flex-col gap-1 text-xs text-gray-400 mt-2">
                    <p className="flex items-center gap-2">
                      <Calendar size={14} className="text-gray-500" />
                      <span>{upcomingAppointment.appointmentDate} at {upcomingAppointment.timeSlot}</span>
                    </p>
                    <p className="flex items-center gap-2 mt-1">
                      <User size={14} className="text-gray-500" />
                      <span>Stylist: {upcomingAppointment.stylist.name}</span>
                    </p>
                    <p className="flex items-center gap-2 mt-1">
                      <MapPin size={14} className="text-gray-500" />
                      <a 
                        href="https://maps.google.com/?q=123+Inner+Flower+Road,+Colombo+03,+Sri+Lanka" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:underline hover:text-white transition-all"
                      >
                        123 Inner Flower Road, Colombo 03
                      </a>
                    </p>
                    
                    <a 
                      href={getGoogleCalendarLink({
                        date: upcomingAppointment.appointmentDate,
                        timeSlot: upcomingAppointment.timeSlot,
                        title: `Belle Hair Session: ${upcomingAppointment.service ? upcomingAppointment.service.name : upcomingAppointment.salonPackage?.name}`,
                        description: `Stylist: ${upcomingAppointment.stylist.name}\nLocation: 123 Inner Flower Road, Colombo 03, Sri Lanka`
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-accent hover:text-white transition-colors text-[10px] uppercase tracking-wider font-semibold mt-3 w-fit"
                    >
                      <Calendar size={12} />
                      <span>Sync Google Calendar</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:items-end justify-between h-full">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Advance Deposited</span>
                    <span className="text-white font-serif font-bold text-xl">
                      Rs. {upcomingAppointment.advancePaymentAmount.toLocaleString()}
                    </span>
                    <span className="text-[9px] text-gray-400 block mt-1">
                      Total Invoice: Rs. {upcomingAppointment.totalAmount.toLocaleString()}
                    </span>
                  </div>

                  {upcomingAppointment.status === 'PENDING' && (
                    <Link 
                      href="/client/appointments" 
                      className="px-6 py-2.5 rounded-full bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
                    >
                      Complete Checkout
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-white/10 rounded-2xl bg-white/5">
                <AlertCircle size={32} className="text-gray-500 mb-3" />
                <h4 className="text-white font-semibold text-sm mb-1">No Upcoming Bookings</h4>
                <p className="text-gray-400 text-xs max-w-sm mb-4">Book your signature haircut or color today. Transform your hair at Belle Hair.</p>
                <Link 
                  href="/client/booking" 
                  className="px-6 py-2.5 rounded-full bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider transition-all"
                >
                  Schedule Session
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Notifications Panel */}
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex items-center gap-2 pb-4 border-b border-white/5 mb-4 text-white">
            <Bell size={18} />
            <h3 className="font-semibold text-sm">Notifications & Reminders</h3>
          </div>
          
          <div className="flex flex-col gap-4">
            {notifications.map((notif) => (
              <div key={notif.id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="p-2.5 rounded-lg bg-white/5 text-accent h-fit">
                  <Check size={16} />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center w-full">
                    <h4 className="text-white text-xs font-semibold">{notif.title}</h4>
                    <span className="text-[10px] text-gray-500">{notif.createdAt}</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed">{notif.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
