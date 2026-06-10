'use client';

import React, { useState, useEffect } from 'react';
import ClientLayout from '../layout';
import { useAuth } from '@/context/AuthContext';
import API from '@/lib/api';
import { User, Phone, Lock, CheckCircle, Loader2 } from 'lucide-react';

export default function ClientProfile() {
  const { user, updateUserProfile } = useAuth();
  
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Status indicators
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load full profile details from DB
    const loadProfile = async () => {
      try {
        const res = await API.get('/appointments/my-bookings'); // Profile details are cached inside auth user, but let's query user-specific phone number if available
        // Set phoneNumber from user local state
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          setPhoneNumber(parsed.phoneNumber || '0777654321');
        }
      } catch (err) {
        console.log('Error reading phone metadata');
      }
    };
    loadProfile();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage('');
    setProfileError('');
    setLoading(true);

    try {
      await API.put('/users/profile', { firstName, lastName, phoneNumber });
      updateUserProfile(firstName, lastName, phoneNumber);
      setProfileMessage('Profile updated successfully!');
    } catch (err) {
      setProfileError('Failed to update profile. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage('');
    setPasswordError('');

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await API.put('/users/change-password', { currentPassword, newPassword });
      setPasswordMessage('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPasswordError(err.response?.data || 'Incorrect current password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ClientLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Profile Card */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
          <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
            <h2 className="text-white text-lg font-serif tracking-wide font-semibold">Contact Information</h2>
            <p className="text-gray-500 text-xs">Update your display name and contact mobile number.</p>
          </div>

          {profileMessage && (
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs flex items-center gap-2">
              <CheckCircle size={14} />
              <span>{profileMessage}</span>
            </div>
          )}
          {profileError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {profileError}
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">First Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20"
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
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 mt-4 transition-all"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <span>Save Profile Changes</span>
              )}
            </button>
          </form>
        </div>

        {/* Password Card */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
          <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
            <h2 className="text-white text-lg font-serif tracking-wide font-semibold">Change Password</h2>
            <p className="text-gray-500 text-xs">Verify your identity and set a new secure password.</p>
          </div>

          {passwordMessage && (
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs flex items-center gap-2">
              <CheckCircle size={14} />
              <span>{passwordMessage}</span>
            </div>
          )}
          {passwordError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {passwordError}
            </div>
          )}

          <form onSubmit={handleUpdatePassword} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Current Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="password" 
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Confirm New Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 glass-input text-sm focus:border-white/20"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 mt-4 transition-all"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <span>Update Password</span>
              )}
            </button>
          </form>
        </div>

      </div>
    </ClientLayout>
  );
}
