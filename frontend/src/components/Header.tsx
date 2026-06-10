'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { LogOut, LayoutDashboard } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image 
            src="/logo.png" 
            alt="Belle Hair Logo" 
            width={50} 
            height={50} 
            className="rounded-full border border-white/10"
          />
          <span className="font-serif text-xl sm:text-2xl tracking-widest font-semibold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            BELLE HAIR
          </span>
        </Link>

        <nav className="hidden md:flex space-x-8 text-sm uppercase tracking-wider font-medium text-gray-300">
          <Link href="/" className="hover:text-white transition-colors duration-200">Home</Link>
          <Link href="/#services" className="hover:text-white transition-colors duration-200">Services</Link>
          <Link href="/#gallery" className="hover:text-white transition-colors duration-200">Gallery</Link>
          <Link href="/#contact" className="hover:text-white transition-colors duration-200">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link 
                href={user.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/client/dashboard'}
                className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-white/20 rounded-full bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-medium tracking-wide transition-all duration-200"
              >
                <LayoutDashboard size={16} />
                <span>Dashboard</span>
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-2 p-2 rounded-full border border-red-500/20 hover:border-red-500/50 bg-red-500/5 hover:bg-red-500/15 text-red-400 hover:text-red-300 transition-all duration-200"
                title="Log Out"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link 
                href="/login" 
                className="hidden sm:inline-block px-5 py-2 text-sm uppercase tracking-wider text-gray-300 hover:text-white transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link 
                href="/register" 
                className="px-5 py-2.5 rounded-full bg-white hover:bg-gray-200 text-black text-xs sm:text-sm uppercase tracking-wider font-semibold shadow-md hover:shadow-lg hover:-translate-y-[1px] transition-all duration-200"
              >
                Book Now
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
