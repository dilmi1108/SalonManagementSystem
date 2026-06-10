'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '../layout';
import API from '@/lib/api';
import { Search, Trash2, Mail, Phone, Calendar, Loader2 } from 'lucide-react';

interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  loyaltyPoints: number;
  createdAt: string;
}

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const res = await API.get('/users/customers');
      setCustomers(res.data);
    } catch (err) {
      console.log('Error reading customer registry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this customer account? All associated bookings will be affected.')) {
      try {
        await API.delete(`/users/customers/${id}`);
        fetchCustomers();
      } catch (err) {
        console.log('Delete client error');
      }
    }
  };

  const filtered = customers.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
        <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
          <h2 className="text-white text-xl font-bold font-serif tracking-wide font-semibold">Customer Database</h2>
          <p className="text-gray-500 text-xs">Verify registered salon client accounts, contact information, and loyalty point totals.</p>
        </div>

        {/* Action Header */}
        <div className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 w-full sm:w-96">
          <Search size={16} className="text-gray-500" />
          <input 
            type="text" 
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-white border-0 outline-none w-full focus:ring-0"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-white" size={24} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-xs">
            No customers found matching the search criteria.
          </div>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 uppercase tracking-widest font-semibold">
                  <th className="py-4 px-3">Name</th>
                  <th className="py-4 px-3">Email Address</th>
                  <th className="py-4 px-3">Phone</th>
                  <th className="py-4 px-3">Loyalty Points</th>
                  <th className="py-4 px-3">Registered Date</th>
                  <th className="py-4 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.01]">
                    <td className="py-4 px-3 font-medium text-white">
                      {item.firstName} {item.lastName}
                    </td>
                    <td className="py-4 px-3">
                      <span className="flex items-center gap-1">
                        <Mail size={12} className="text-gray-500" />
                        <span>{item.email}</span>
                      </span>
                    </td>
                    <td className="py-4 px-3">
                      <span className="flex items-center gap-1">
                        <Phone size={12} className="text-gray-500" />
                        <span>{item.phoneNumber || 'N/A'}</span>
                      </span>
                    </td>
                    <td className="py-4 px-3">
                      <span className="font-bold text-accent">{item.loyaltyPoints} Pts</span>
                    </td>
                    <td className="py-4 px-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-gray-500" />
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                      </span>
                    </td>
                    <td className="py-4 px-3 text-right">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all inline-flex"
                        title="Delete Client"
                      >
                        <Trash2 size={14} />
                      </button>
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
