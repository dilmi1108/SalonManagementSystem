'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import API from '@/lib/api';
import { getImageUrl } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Calendar, Sparkles, Star, MapPin, Phone, Mail, Clock, Check, ArrowRight } from 'lucide-react';

interface Service {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  imageUrl: string;
}

interface SalonPackage {
  id: number;
  name: string;
  description: string;
  price: number;
}

interface Review {
  id: number;
  user: { firstName: string; lastName: string };
  rating: number;
  comment: string;
}

interface GalleryImage {
  id: number;
  beforeImageUrl: string;
  afterImageUrl: string;
  title: string;
  type: string;
}

// Fallback Seed Data for Client-Only Rendering
const fallbackServices: Service[] = [
  { id: 1, name: 'Hair Cut', description: 'Premium custom haircut designed by our master stylists to match your face shape.', durationMinutes: 45, price: 1500, imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Hair Coloring', description: 'Expert coloring services including balayage, highlights, full tint, or custom shades.', durationMinutes: 120, price: 5000, imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Hair Treatment', description: 'Nourishing and restorative deep-conditioning treatments to repair damaged hair.', durationMinutes: 60, price: 3000, imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: 'Hair Styling', description: 'Beautiful styling for any occasion: blowouts, curls, elegant updos, or sleek straight look.', durationMinutes: 45, price: 2000, imageUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=600&auto=format&fit=crop' }
];

const fallbackPackages: SalonPackage[] = [
  { id: 1, name: 'Basic Package', description: 'Includes Hair Wash and precision Hair Cut.', price: 2000 },
  { id: 2, name: 'Premium Package', description: 'Includes Hair Wash, precision Hair Cut, and custom Hair Coloring.', price: 6500 },
  { id: 3, name: 'Luxury Package', description: 'Includes Hair Wash, precision Hair Cut, custom Hair Coloring, and restorative Hair Treatment.', price: 9000 }
];

const fallbackReviews: Review[] = [
  { id: 1, user: { firstName: 'Jane', lastName: 'Doe' }, rating: 5, comment: 'Absolutely loved the service! Marcus gave me the best haircut of my life. Highly recommended!' },
  { id: 2, user: { firstName: 'Samantha', lastName: 'Lee' }, rating: 5, comment: 'The balayage coloring is gorgeous. Elena is a true artist with hair color!' },
  { id: 3, user: { firstName: 'Emily', lastName: 'Stone' }, rating: 5, comment: 'Perfect bridal styling session. My hair looked stunning all night. Professional staff!' }
];

const fallbackGallery: GalleryImage[] = [
  { id: 1, beforeImageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=400&auto=format&fit=crop', afterImageUrl: 'https://images.unsplash.com/photo-1605497746444-ac96d5eb944f?q=80&w=400&auto=format&fit=crop', title: 'Blonde Balayage Glow-Up', type: 'TRANSFORMATION' },
  { id: 2, beforeImageUrl: 'https://images.unsplash.com/photo-1500336624423-ee2662fa96bf?q=80&w=400&auto=format&fit=crop', afterImageUrl: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=400&auto=format&fit=crop', title: 'Copper Red Hair Transformation', type: 'TRANSFORMATION' }
];

export default function Home() {
  const [services, setServices] = useState<Service[]>(fallbackServices);
  const [packages, setPackages] = useState<SalonPackage[]>(fallbackPackages);
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);
  const [gallery, setGallery] = useState<GalleryImage[]>(fallbackGallery);

  useEffect(() => {
    // Attempt to fetch live database values from backend, fallback silently to local seeds
    const fetchData = async () => {
      try {
        const servicesRes = await API.get('/services?activeOnly=true');
        if (servicesRes.data && servicesRes.data.length > 0) setServices(servicesRes.data);
        
        const packagesRes = await API.get('/packages?activeOnly=true');
        if (packagesRes.data && packagesRes.data.length > 0) setPackages(packagesRes.data);
        
        const reviewsRes = await API.get('/reviews/approved');
        if (reviewsRes.data && reviewsRes.data.length > 0) setReviews(reviewsRes.data);
        
        const galleryRes = await API.get('/gallery');
        if (galleryRes.data && galleryRes.data.length > 0) setGallery(galleryRes.data);
      } catch (err) {
        console.log('Using default salon seed data due to connection offline');
      }
    };
    fetchData();
  }, []);

  return (
    <div className="relative min-h-screen bg-black">
      <Header />

      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1920&auto=format&fit=crop"
            alt="Salon Interior Background"
            fill
            priority
            className="object-cover opacity-30 scale-105 filter blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <Image 
              src="/logo.png" 
              alt="Belle Hair Brand Logo" 
              width={110} 
              height={110} 
              className="rounded-full border border-white/20 shadow-lg"
            />
            <span className="font-serif tracking-[0.25em] text-white/70 uppercase text-xs sm:text-sm font-semibold">
              Boutique Hair Salon
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white"
          >
            Reveal Your Natural Radiance
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-gray-300 max-w-2xl text-sm sm:text-lg leading-relaxed"
          >
            Step into a world of pure indulgence. Experience premium hair services tailored exclusively to your face shape, features, and individual lifestyle.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto"
          >
            <Link 
              href="/register" 
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-gray-200 text-black font-semibold uppercase tracking-wider text-xs sm:text-sm transition-all duration-200"
            >
              <Calendar size={16} />
              <span>Book Appointment</span>
            </Link>
            <a 
              href="#services" 
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold uppercase tracking-wider text-xs sm:text-sm transition-all duration-200"
            >
              <span>View Services</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. About Us Section */}
      <section className="py-24 bg-zinc-950/40 relative" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* About Images */}
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-64 rounded-2xl overflow-hidden border border-white/5">
                  <Image 
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400&auto=format&fit=crop"
                    alt="Stylist Hair Washing"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-40 rounded-2xl overflow-hidden border border-white/5">
                  <Image 
                    src="https://images.unsplash.com/photo-1605497746444-ac96d5eb944f?q=80&w=400&auto=format&fit=crop"
                    alt="Restorative Hair Treatment"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="relative h-40 rounded-2xl overflow-hidden border border-white/5">
                  <Image 
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400&auto=format&fit=crop"
                    alt="Precision Hair Cut"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-64 rounded-2xl overflow-hidden border border-white/5">
                  <Image 
                    src="https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?q=80&w=400&auto=format&fit=crop"
                    alt="Luxury Styling Finish"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* About Text */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2 text-accent">
                <Sparkles size={16} />
                <span className="uppercase tracking-widest text-xs font-semibold">About Belle Hair</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                Boutique Hair Styling Redefined
              </h2>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Welcome to Belle Hair, where elegance meets precision. Founded with a vision to deliver a premium luxury salon experience, we provide a private sanctuary where master stylists utilize modern techniques and premium organic ingredients to craft hair that reveals your true internal radiance.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-4">
                <div className="flex flex-col gap-2">
                  <h4 className="text-white font-semibold uppercase tracking-wider text-xs">Our Mission</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    To deliver bespoke hair styling of the highest order, merging luxury customer service with artistic excellence to elevate your confidence.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-white font-semibold uppercase tracking-wider text-xs">Our Vision</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    To become the premier luxury hair care destination known for innovation, artistic integrity, and exceptional guest comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-24" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-accent uppercase tracking-widest text-xs font-semibold">Bespoke Options</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold">Our Signature Services</h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Explore our range of premium hair care services, meticulously curated to pamper your hair.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={getImageUrl(service.imageUrl)} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/10 text-xs font-medium text-white">
                    {service.durationMinutes} Mins
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow gap-3 justify-between">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-lg font-semibold tracking-wide">{service.name}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed">{service.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                    <span className="text-white font-serif font-bold text-lg">Rs. {service.price.toLocaleString()}</span>
                    <Link 
                      href="/register" 
                      className="text-white hover:text-accent transition-colors flex items-center gap-1 text-xs uppercase tracking-wider font-semibold"
                    >
                      <span>Book</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Packages Section */}
      <section className="py-24 bg-zinc-950/30" id="packages">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-accent uppercase tracking-widest text-xs font-semibold">Special Package Pricing</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold">Luxury Hair Bundles</h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Combine essential styling services into our premium multi-step beauty sessions for ultimate hair pampering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div 
                key={pkg.id} 
                className={`glass-panel rounded-3xl p-8 flex flex-col justify-between gap-6 relative ${
                  idx === 1 ? 'border-accent/40 ring-1 ring-accent/30' : ''
                }`}
              >
                {idx === 1 && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-widest">
                    Most Popular
                  </span>
                )}
                <div className="flex flex-col gap-4">
                  <h3 className="text-white text-xl font-bold tracking-wide font-serif">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-3xl font-serif font-bold text-white">Rs. {pkg.price.toLocaleString()}</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed mt-2">{pkg.description}</p>
                  
                  {/* Service list items */}
                  <ul className="space-y-3 mt-6 text-xs text-gray-500">
                    <li className="flex items-center gap-2">
                      <Check size={14} className="text-accent" />
                      <span>Signature scalp cleaning & wash</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={14} className="text-accent" />
                      <span>Master precision haircut</span>
                    </li>
                    {idx >= 1 && (
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-accent" />
                        <span>Premium custom hair coloring</span>
                      </li>
                    )}
                    {idx >= 2 && (
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-accent" />
                        <span>Restorative deep conditioning treatment</span>
                      </li>
                    )}
                  </ul>
                </div>
                
                <Link 
                  href="/register" 
                  className={`w-full py-3 rounded-xl text-xs uppercase tracking-wider font-semibold text-center mt-6 transition-all duration-200 ${
                    idx === 1 
                      ? 'bg-white hover:bg-gray-200 text-black' 
                      : 'border border-white/20 hover:border-white/40 hover:bg-white/5 text-white'
                  }`}
                >
                  Choose Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="py-24" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-accent uppercase tracking-widest text-xs font-semibold">Testimonials</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold">Voices of Belle Guests</h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Read how clients experience our premium services and hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="glass-panel p-8 rounded-2xl flex flex-col gap-4 justify-between">
                <div className="flex flex-col gap-3">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-white text-white" />
                    ))}
                  </div>
                  <p className="text-gray-300 italic text-sm leading-relaxed">"{review.comment}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs text-white">
                    {review.user.firstName[0]}
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-semibold">{review.user.firstName} {review.user.lastName}</h4>
                    <span className="text-gray-500 text-[10px]">Verified Belle Guest</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Section */}
      <section className="py-24 bg-zinc-950/20" id="gallery">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-accent uppercase tracking-widest text-xs font-semibold">Portfolio Showcase</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold">Hair Transformations</h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Witness the power of expert hair transformations before and after visiting Belle Hair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {gallery.map((item) => (
              <div key={item.id} className="glass-panel rounded-2xl overflow-hidden p-6 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden">
                    <img 
                      src={getImageUrl(item.beforeImageUrl)} 
                      alt="Before Haircut" 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-black/60 backdrop-blur-sm text-[10px] tracking-wider uppercase text-white font-medium">
                      Before
                    </span>
                  </div>
                  <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden">
                    <img 
                      src={getImageUrl(item.afterImageUrl)} 
                      alt="After Haircut" 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-white text-black text-[10px] tracking-wider uppercase font-semibold">
                      After
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <h4 className="text-white text-sm font-semibold tracking-wide">{item.title}</h4>
                  <span className="text-gray-500 text-[10px] tracking-widest uppercase">{item.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact & Map Section */}
      <section className="py-24 border-t border-white/5" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Details */}
            <div className="flex flex-col gap-8 justify-center">
              <div className="flex flex-col gap-3">
                <span className="text-accent uppercase tracking-widest text-xs font-semibold">Get in Touch</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold">Salon Location & Contact</h2>
                <p className="text-gray-400 text-sm">
                  We invite you to experience our salon hospitality. Visit us or contact our front desk to book your private session.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 h-fit text-accent">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Our Location</h4>
                    <p className="text-gray-400 leading-relaxed text-xs">
                      123 Inner Flower Road,<br />Colombo 03, Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 h-fit text-accent">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone Enquiries</h4>
                    <p className="text-gray-400 text-xs">
                      +94 11 234 5678
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 h-fit text-accent">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email Enquiries</h4>
                    <p className="text-gray-400 text-xs">
                      appointments@bellehair.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 h-fit text-accent">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Working Days</h4>
                    <p className="text-gray-400 text-xs">
                      Wednesday - Sunday
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="relative h-96 sm:h-[450px] rounded-3xl overflow-hidden border border-white/5">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7984670275815!2d79.8485293758368!3d6.914682893084795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d1980!2d79.8511043!3d6.9146829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2slk!4v1717589146196!5m2!1sen!2slk" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(80%)' }} 
                allowFullScreen={false} 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
