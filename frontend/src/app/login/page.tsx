'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, ArrowLeft, Loader2 } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1920&auto=format&fit=crop"
          alt="Salon background"
          fill
          className="object-cover opacity-15 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-black/80" />
      </div>

      <div className="relative z-10 w-full max-w-md glass-panel p-8 rounded-3xl shadow-glass-md flex flex-col gap-6">
        <Link href="/" className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors w-fit">
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        <div className="flex flex-col items-center gap-3 text-center">
          <Image 
            src="/logo.png" 
            alt="Belle Hair Logo" 
            width={60} 
            height={60} 
            className="rounded-full border border-white/10"
          />
          <h2 className="font-serif text-2xl font-semibold tracking-wider text-white">Sign In to Belle Hair</h2>
          <p className="text-gray-500 text-xs">Enter your registered email and password</p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 glass-input text-sm focus:border-white/20" 
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 glass-input text-sm focus:border-white/20" 
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 mt-2 transition-all duration-200 shadow-md"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-2">
          New client?{' '}
          <Link href="/register" className="text-white hover:underline">
            Register Account
          </Link>
        </p>
      </div>
    </div>
  );
}
