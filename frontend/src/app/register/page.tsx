'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, User, Phone, ArrowLeft, Loader2 } from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      await register(firstName, lastName, email, phoneNumber, password);
    } catch (err: any) {
      setError(err.message || 'Registration failed. Email might already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center px-4 py-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1920&auto=format&fit=crop"
          alt="Salon background"
          fill
          className="object-cover opacity-15 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-black/80" />
      </div>

      <div className="relative z-10 w-full max-w-lg glass-panel p-8 rounded-3xl shadow-glass-md flex flex-col gap-6">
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
          <h2 className="font-serif text-2xl font-semibold tracking-wider text-white">Create Account</h2>
          <p className="text-gray-500 text-xs">Join Belle Hair as a client to unlock bookings and loyalty points</p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">First Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20" 
                  placeholder="John"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Last Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20" 
                  placeholder="Doe"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20" 
                placeholder="john.doe@example.com"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="tel" 
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20" 
                placeholder="0771234567"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 mt-4 transition-all duration-200 shadow-md"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Registering Account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-2">
          Already registered?{' '}
          <Link href="/login" className="text-white hover:underline">
            Sign In Here
          </Link>
        </p>
      </div>
    </div>
  );
}
