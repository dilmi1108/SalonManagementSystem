'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, History, LayoutDashboard } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'ROLE_CLIENT')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'ROLE_CLIENT') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent border-white animate-spin" />
      </div>
    );
  }

  const links = [
    { name: 'Overview', href: '/client/dashboard', icon: LayoutDashboard },
    { name: 'Book Appointment', href: '/client/booking', icon: Calendar },
    { name: 'Booking History', href: '/client/appointments', icon: History },
    { name: 'Edit Profile', href: '/client/profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col justify-between">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 flex-grow w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="glass-panel p-6 rounded-2xl h-fit flex flex-col gap-6">
            <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
              <span className="text-gray-400 text-[10px] uppercase tracking-wider">Logged Client</span>
              <h3 className="text-white font-semibold">{user.firstName} {user.lastName}</h3>
              <span className="text-[10px] text-accent uppercase tracking-widest font-semibold">{user.loyaltyPoints} Loyalty Points</span>
            </div>
            
            <nav className="flex flex-col gap-2 text-sm text-gray-400">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white/5 hover:text-white transition-all ${
                      isActive ? 'bg-white/5 text-white border border-white/5' : ''
                    }`}
                  >
                    <Icon size={18} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          <main className="lg:col-span-3 flex flex-col gap-6">
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
