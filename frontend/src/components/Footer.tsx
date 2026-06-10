'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="Belle Hair Logo" 
                width={45} 
                height={45} 
                className="rounded-full border border-white/10"
              />
              <span className="font-serif text-lg tracking-widest font-semibold text-white">
                BELLE HAIR
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Reveal your natural radiance at our boutique luxury salon. We specialize in precision cuts, custom hair colorings, bridal styles, and restorative treatments.
            </p>
          </div>

          {/* Column 2: Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white uppercase tracking-wider text-sm font-semibold flex items-center gap-2">
              <Clock size={16} className="text-gray-400" />
              Hours of Operation
            </h3>
            <ul className="text-sm space-y-2 text-gray-500">
              <li>Wednesday - Friday: 9:00 AM - 8:00 PM</li>
              <li>Saturday: 9:00 AM - 6:00 PM</li>
              <li>Sunday: 10:00 AM - 4:00 PM</li>
              <li className="text-red-500/80">Monday & Tuesday: Closed</li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white uppercase tracking-wider text-sm font-semibold">Contact Us</h3>
            <ul className="text-sm space-y-3 text-gray-500">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+94 11 234 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>appointments@bellehair.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>123 Inner Flower Road, Colombo 03, Sri Lanka</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white uppercase tracking-wider text-sm font-semibold">Follow Us</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Stay inspired by following our hair transformations and updates on social media.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Belle Hair Salon. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gray-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
