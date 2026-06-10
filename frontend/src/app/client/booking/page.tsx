'use client';

import React, { useState, useEffect } from 'react';
import ClientLayout from '../layout';
import API from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Calendar, User, Clock, CreditCard, Sparkles, Check, ChevronRight, Loader2, ArrowLeft } from 'lucide-react';
import { getGoogleCalendarLink } from '@/lib/utils';

interface Service {
  id: number;
  name: string;
  price: number;
  durationMinutes: number;
  description: string;
}

interface SalonPackage {
  id: number;
  name: string;
  price: number;
  description: string;
}

interface Stylist {
  id: number;
  name: string;
  specialty: string;
  experienceYears: number;
}

export default function ClientBooking() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState<'service' | 'package'>('service');
  
  // Data lists
  const [services, setServices] = useState<Service[]>([]);
  const [packages, setPackages] = useState<SalonPackage[]>([]);
  const [stylists, setStylists] = useState<Stylist[]>([]);
  const [availableSlots, setAvailableSlots] = useState<String[]>([]);
  
  // Selected fields
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<SalonPackage | null>(null);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  
  // Checkout process states
  const [loading, setLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [createdAppointmentId, setCreatedAppointmentId] = useState<number | null>(null);
  const [paymentGateway, setPaymentGateway] = useState<'STRIPE' | 'PAYHERE'>('STRIPE');
  const [cardNumber, setCardNumber] = useState('');

  // Initial Fetches
  useEffect(() => {
    const fetchData = async () => {
      try {
        const servicesRes = await API.get('/services?activeOnly=true');
        setServices(servicesRes.data);
        
        const packagesRes = await API.get('/packages?activeOnly=true');
        setPackages(packagesRes.data);
        
        const stylistsRes = await API.get('/stylists?activeOnly=true');
        setStylists(stylistsRes.data);
      } catch (err) {
        console.log('Error fetching metadata');
      }
    };
    fetchData();
  }, []);

  // Fetch Slots on Stylist / Date select
  useEffect(() => {
    if (selectedStylist && selectedDate) {
      const fetchSlots = async () => {
        try {
          const res = await API.get(`/stylists/${selectedStylist.id}/availability?date=${selectedDate}`);
          setAvailableSlots(res.data);
        } catch (err) {
          console.log('Error fetching slots');
        }
      };
      fetchSlots();
    }
  }, [selectedStylist, selectedDate]);

  // Calculations
  const totalPrice = bookingType === 'service' ? (selectedService?.price || 0) : (selectedPackage?.price || 0);
  const advancePayment = totalPrice * 0.3;

  // Handle Book Trigger
  const handleBookingSubmission = async () => {
    setBookingError('');
    setLoading(true);
    try {
      const payload = {
        stylistId: selectedStylist?.id,
        serviceId: bookingType === 'service' ? selectedService?.id : null,
        packageId: bookingType === 'package' ? selectedPackage?.id : null,
        appointmentDate: selectedDate,
        timeSlot: selectedSlot
      };
      
      const res = await API.post('/appointments/book', payload);
      setCreatedAppointmentId(res.data.id);
      setStep(4);
    } catch (err: any) {
      setBookingError(err.response?.data?.message || 'Stylist already booked for selected slot. Choose another time slot.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Simulated Payment
  const handleCheckoutProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulate API callback hook
      const txnId = 'TXN-' + Math.floor(Math.random() * 100000000);
      const payload = {
        appointmentId: createdAppointmentId,
        transactionId: txnId,
        paymentGateway: paymentGateway,
        amount: advancePayment
      };
      
      await API.post('/payments/process', payload);
      setStep(5);
    } catch (err) {
      setBookingError('Simulated checkout failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStepHeader = () => {
    switch (step) {
      case 1: return { title: 'Select Service or Package', desc: 'Choose a signature hair service or package bundle.' };
      case 2: return { title: 'Choose Stylist Specialist', desc: 'Our master stylists have unique hair specializations.' };
      case 3: return { title: 'Select Date & Time Slot', desc: 'Schedules are updated in real-time based on stylist.' };
      case 4: return { title: 'Process 30% Advance Deposit', desc: 'Complete checkout deposit to confirm your salon booking.' };
      case 5: return { title: 'Booking Confirmed!', desc: 'We look forward to styling your hair.' };
      default: return { title: '', desc: '' };
    }
  };

  const headerInfo = getStepHeader();

  return (
    <ClientLayout>
      <div className="flex flex-col gap-6">
        {/* Step Indicators */}
        <div className="flex items-center justify-between glass-panel px-6 py-4 rounded-2xl text-xs text-gray-500 overflow-x-auto gap-4">
          <span className={step >= 1 ? 'text-white font-semibold' : ''}>1. Service</span>
          <ChevronRight size={14} />
          <span className={step >= 2 ? 'text-white font-semibold' : ''}>2. Stylist</span>
          <ChevronRight size={14} />
          <span className={step >= 3 ? 'text-white font-semibold' : ''}>3. Schedule</span>
          <ChevronRight size={14} />
          <span className={step >= 4 ? 'text-white font-semibold' : ''}>4. Payment</span>
          <ChevronRight size={14} />
          <span className={step === 5 ? 'text-white font-semibold' : ''}>5. Done</span>
        </div>

        {/* Wizard Panel */}
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden flex flex-col gap-6">
          <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
            <h2 className="text-white text-xl font-bold font-serif tracking-wide">{headerInfo.title}</h2>
            <p className="text-gray-500 text-xs">{headerInfo.desc}</p>
          </div>

          {bookingError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {bookingError}
            </div>
          )}

          {/* STEP 1: SERVICE / PACKAGE */}
          {step === 1 && (
            <div className="flex flex-col gap-6">
              {/* Selector Tabs */}
              <div className="flex bg-white/5 p-1 rounded-xl w-fit border border-white/5">
                <button 
                  onClick={() => setBookingType('service')}
                  className={`px-6 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all ${
                    bookingType === 'service' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Individual Services
                </button>
                <button 
                  onClick={() => setBookingType('package')}
                  className={`px-6 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all ${
                    bookingType === 'package' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Luxury Packages
                </button>
              </div>

              {bookingType === 'service' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => setSelectedService(item)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col gap-2 justify-between ${
                        selectedService?.id === item.id 
                          ? 'bg-white/10 border-white/40 shadow-glass-sm' 
                          : 'bg-white/5 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                        <span className="text-gray-500 text-[10px] uppercase tracking-wider">{item.durationMinutes} Mins</span>
                      </div>
                      <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                      <span className="text-white font-serif font-bold text-sm mt-2">Rs. {item.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {packages.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => setSelectedPackage(item)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col gap-2 justify-between ${
                        selectedPackage?.id === item.id 
                          ? 'bg-white/10 border-white/40 shadow-glass-sm' 
                          : 'bg-white/5 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                      </div>
                      <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                      <span className="text-white font-serif font-bold text-sm mt-2">Rs. {item.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end mt-4">
                <button
                  disabled={bookingType === 'service' ? !selectedService : !selectedPackage}
                  onClick={() => setStep(2)}
                  className="px-8 py-3 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center gap-2"
                >
                  <span>Select Stylist</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: STYLIST */}
          {step === 2 && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {stylists.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => setSelectedStylist(item)}
                    className={`p-6 rounded-2xl border cursor-pointer transition-all flex flex-col gap-3 ${
                      selectedStylist?.id === item.id 
                        ? 'bg-white/10 border-white/40 shadow-glass-sm' 
                        : 'bg-white/5 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm text-white">
                      {item.name[0]}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                      <span className="text-[10px] text-gray-500 block mt-0.5">{item.experienceYears} Years Experience</span>
                    </div>
                    <span className="text-[10px] text-accent uppercase tracking-widest font-semibold mt-2">{item.specialty}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-4">
                <button 
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-white font-semibold text-xs uppercase tracking-wider transition-all"
                >
                  Back
                </button>
                <button
                  disabled={!selectedStylist}
                  onClick={() => setStep(3)}
                  className="px-8 py-3 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center gap-2"
                >
                  <span>Schedule Appointment</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SCHEDULE */}
          {step === 3 && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Date Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Select Date</label>
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setSelectedSlot('');
                    }}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 glass-input text-sm focus:border-white/20"
                  />
                </div>

                {/* Available Slots */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Available Time Slots</label>
                  {!selectedDate ? (
                    <span className="text-xs text-gray-500">Please choose a date to check availability schedule.</span>
                  ) : availableSlots.length === 0 ? (
                    <span className="text-xs text-gray-500">No available slots for this date. Choose another date.</span>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot.toString()}
                          onClick={() => setSelectedSlot(slot.toString())}
                          className={`py-3 rounded-xl border text-xs font-semibold tracking-wider transition-all ${
                            selectedSlot === slot 
                              ? 'bg-white text-black border-white' 
                              : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between mt-4">
                <button 
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-white font-semibold text-xs uppercase tracking-wider transition-all"
                >
                  Back
                </button>
                <button
                  disabled={!selectedDate || !selectedSlot || loading}
                  onClick={handleBookingSubmission}
                  className="px-8 py-3 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm & Checkout</span>
                      <ChevronRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: PAYMENT */}
          {step === 4 && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                {/* Summary */}
                <div className="flex flex-col gap-4 bg-white/5 p-6 rounded-2xl border border-white/5">
                  <h3 className="text-white font-semibold text-sm pb-2 border-b border-white/5 uppercase tracking-wider">Booking Invoice Breakdown</h3>
                  
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Selected Category</span>
                    <span className="text-white font-medium capitalize">{bookingType}</span>
                  </div>

                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Service Item</span>
                    <span className="text-white font-medium">
                      {bookingType === 'service' ? selectedService?.name : selectedPackage?.name}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Stylist Specialist</span>
                    <span className="text-white font-medium">{selectedStylist?.name}</span>
                  </div>

                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Scheduled Visit</span>
                    <span className="text-white font-medium">{selectedDate} at {selectedSlot}</span>
                  </div>

                  <div className="flex justify-between text-xs text-gray-400 pt-2 border-t border-white/5">
                    <span>Total Session Cost</span>
                    <span className="text-white font-semibold">Rs. {totalPrice.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-sm text-white pt-2 border-t border-white/5 font-bold">
                    <span>30% Advance Deposit Required</span>
                    <span className="text-accent">Rs. {advancePayment.toLocaleString()}</span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleCheckoutProcess} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Payment Gateway</label>
                    <div className="flex gap-4">
                      <button 
                        type="button"
                        onClick={() => setPaymentGateway('STRIPE')}
                        className={`flex-1 py-3.5 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all ${
                          paymentGateway === 'STRIPE' ? 'bg-white text-black border-white' : 'bg-white/5 border-white/5 text-gray-400'
                        }`}
                      >
                        Stripe
                      </button>
                      <button 
                        type="button"
                        onClick={() => setPaymentGateway('PAYHERE')}
                        className={`flex-1 py-3.5 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all ${
                          paymentGateway === 'PAYHERE' ? 'bg-white text-black border-white' : 'bg-white/5 border-white/5 text-gray-400'
                        }`}
                      >
                        PayHere
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">Card Information</label>
                    <input 
                      type="text" 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 •••• •••• 4242"
                      className="w-full px-4 py-3 glass-input text-sm focus:border-white/20"
                      maxLength={19}
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 mt-4 transition-all"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Processing Deposit Transaction...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard size={16} />
                        <span>Pay Rs. {advancePayment.toLocaleString()} Deposit</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* STEP 5: DONE */}
          {step === 5 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Confirmation details */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left p-8 bg-white/5 rounded-3xl border border-white/5 gap-6">
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                  <Check size={28} />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-3xl font-bold text-white">Styling Session Confirmed!</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                    Thank you for choosing Belle Hair. Your 30% advance deposit has been processed successfully and your booking is now confirmed. We look forward to seeing you!
                  </p>
                </div>
                
                {/* Google Calendar Button */}
                <a 
                  href={getGoogleCalendarLink({
                    date: selectedDate,
                    timeSlot: selectedSlot,
                    title: `Belle Hair: ${bookingType === 'service' ? selectedService?.name : selectedPackage?.name}`,
                    description: `Stylist: ${selectedStylist?.name}\nLocation: 123 Inner Flower Road, Colombo 03, Sri Lanka`
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 text-white font-semibold uppercase tracking-wider text-xs transition-all w-full sm:w-auto"
                >
                  <Calendar size={14} className="text-accent" />
                  <span>Add to Google Calendar</span>
                </a>

                <div className="flex flex-col sm:flex-row gap-4 w-full pt-4 border-t border-white/5">
                  <button 
                    onClick={() => router.push('/client/dashboard')}
                    className="flex-1 px-6 py-3 rounded-xl bg-white hover:bg-gray-200 text-black font-semibold text-xs uppercase tracking-wider transition-all text-center"
                  >
                    View Dashboard
                  </button>
                  <button 
                    onClick={() => {
                      // Reset wizard
                      setStep(1);
                      setSelectedService(null);
                      setSelectedPackage(null);
                      setSelectedStylist(null);
                      setSelectedDate('');
                      setSelectedSlot('');
                      setCardNumber('');
                    }}
                    className="flex-1 px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-white font-semibold text-xs uppercase tracking-wider transition-all text-center"
                  >
                    Book Another Session
                  </button>
                </div>
              </div>

              {/* Map & Location */}
              <div className="flex flex-col gap-4 bg-white/5 p-6 rounded-3xl border border-white/5">
                <div className="flex flex-col gap-1">
                  <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Salon Location</h4>
                  <p className="text-gray-400 text-xs">123 Inner Flower Road, Colombo 03, Sri Lanka</p>
                </div>
                <div className="h-64 rounded-2xl overflow-hidden border border-white/10 relative">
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
          )}

        </div>
      </div>
    </ClientLayout>
  );
}
