'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, BarChart3, TrendingUp, Loader2 } from 'lucide-react';

export default function AdminReports() {
  const [popularity, setPopularity] = useState<{ name: string; value: number }[]>([]);
  const [revenue, setRevenue] = useState<{ name: string; value: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchReports = async () => {
      try {
        const popularityRes = await API.get('/reports/service-popularity');
        const popularityData = Object.entries(popularityRes.data).map(([k, v]) => ({
          name: k,
          value: Number(v)
        }));
        setPopularity(popularityData);

        const revenueRes = await API.get('/reports/revenue');
        const revenueData = Object.entries(revenueRes.data).map(([k, v]) => ({
          name: k,
          value: Number(v)
        })).reverse(); // Sort oldest to newest
        setRevenue(revenueData);
      } catch (err) {
        console.log('Error reading analytics reports');
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const handleExportCSV = async () => {
    try {
      const res = await API.get('/reports/export/csv', { responseType: 'blob' });
      const blob = new Blob([res.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'revenue_report.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('Failed to download CSV report');
    }
  };

  return (
    <AdminLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex justify-between items-center pb-4 border-b border-white/5">
          <div className="flex flex-col gap-1">
            <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Reports & Analytics</h2>
            <p className="text-gray-500 text-xs">Analyze service popularity, client registrations, and download financial spreadsheets.</p>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Service Popularity Chart */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
              <h3 className="text-white text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <BarChart3 size={16} className="text-gray-500" />
                Service Popularity
              </h3>
              
              <div className="h-64 w-full text-xs mt-2">
                {mounted && popularity.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={popularity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}
                        labelStyle={{ color: '#9ca3af' }}
                      />
                      <Bar dataKey="value" fill="#ffffff" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <span className="text-gray-500 block text-center py-20">No service bookings recorded yet.</span>
                )}
              </div>
            </div>

            {/* Revenue Report Chart */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
              <h3 className="text-white text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <TrendingUp size={16} className="text-gray-500" />
                Revenue Trends (Rs.)
              </h3>

              <div className="h-64 w-full text-xs mt-2">
                {mounted && revenue.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenue} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}
                        labelStyle={{ color: '#9ca3af' }}
                      />
                      <Bar dataKey="value" fill="#C0C0C0" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <span className="text-gray-500 block text-center py-20">No completed transactions recorded yet.</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
