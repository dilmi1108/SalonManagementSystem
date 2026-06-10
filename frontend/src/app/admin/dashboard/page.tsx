'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { Users, Calendar, Clock, Award, CreditCard, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Stats {
  totalCustomers: number;
  totalAppointments: number;
  todaysAppointments: number;
  monthlyRevenue: number;
  pendingPayments: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalCustomers: 0,
    totalAppointments: 0,
    todaysAppointments: 0,
    monthlyRevenue: 0,
    pendingPayments: 0
  });
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchStats = async () => {
      try {
        const res = await API.get('/reports/dashboard');
        setStats(res.data);
      } catch (err) {
        console.log('Error reading dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = [
    { name: 'Jan', revenue: 25000 },
    { name: 'Feb', revenue: 32000 },
    { name: 'Mar', revenue: 29000 },
    { name: 'Apr', revenue: 43000 },
    { name: 'May', revenue: 38000 },
    { name: 'Jun', revenue: stats.monthlyRevenue > 0 ? stats.monthlyRevenue : 49000 }
  ];

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        
        {/* Stat Cards */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            <div className="glass-panel p-5 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white">
                <Users size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[9px] uppercase tracking-wider">Clients</span>
                <span className="text-white font-bold text-base">{stats.totalCustomers}</span>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white">
                <Calendar size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[9px] uppercase tracking-wider">Bookings</span>
                <span className="text-white font-bold text-base">{stats.totalAppointments}</span>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white">
                <Clock size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[9px] uppercase tracking-wider">Today's</span>
                <span className="text-white font-bold text-base">{stats.todaysAppointments}</span>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white">
                <Award size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[9px] uppercase tracking-wider">Revenue (Monthly)</span>
                <span className="text-white font-bold text-base">Rs. {stats.monthlyRevenue.toLocaleString()}</span>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white">
                <CreditCard size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[9px] uppercase tracking-wider">Unpaid</span>
                <span className="text-white font-bold text-base">{stats.pendingPayments} Bookings</span>
              </div>
            </div>
          </div>
        )}

        {/* Charts & Plots */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
          <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
            <h3 className="text-white text-base font-bold font-serif tracking-wide">Revenue Performance Trends</h3>
            <p className="text-gray-500 text-xs">A visual history of completed session revenue generated over the past 6 months.</p>
          </div>

          <div className="h-72 w-full text-xs">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}
                    labelStyle={{ color: '#9ca3af' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#ffffff" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
