"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function BookingPortalContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Default active tab context parsing from URL params
  const typeParam = searchParams.get('type');
  const [activeTab, setActiveTab] = useState<'doctor' | 'physio' | 'lab'>('doctor');

  useEffect(() => {
    if (typeParam === 'doctor' || typeParam === 'physio' || typeParam === 'lab') {
      setActiveTab(typeParam);
    }
  }, [typeParam]);

  // Handle manual tab switching and clean URL updating
  const handleTabChange = (tab: 'doctor' | 'physio' | 'lab') => {
    setActiveTab(tab);
    router.push(`/booking?type=${tab}`, { scroll: false });
  };

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    date: '',
    timeSlot: '',
    specialty: '', // For Doctors
    condition: '', // For Physio
    testType: '',   // For Labs
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Future API integration node: payload contains activeTab + formData
    console.log("Submitting Booking payload:", { service: activeTab, ...formData });
    setIsSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Schedule Instant Care
          </h1>
          <p className="text-slate-500 text-sm sm:text-base">
            Fill out the rapid booking form below. Our response engine active-triggers setup updates in real-time.
          </p>
        </div>

        {/* Dynamic Service Selection Tabs */}
        <div className="bg-slate-200/60 p-1.5 rounded-2xl grid grid-cols-3 gap-1 mb-8 text-center border border-slate-200">
          <button
            type="button"
            onClick={() => handleTabChange('doctor')}
            className={`py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeTab === 'doctor'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🩺 Doctor
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('physio')}
            className={`py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeTab === 'physio'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🩻 Physio
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('lab')}
            className={`py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeTab === 'lab'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🔬 Lab Test
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="text-5xl bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center font-bold text-emerald-600 mx-auto border border-emerald-100">
                ✓
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950">Booking Request Placed!</h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
                Thank you, <strong className="text-slate-950">{formData.name}</strong>. Reliefio systems are assigning a certified {activeTab} professional to your request. You will receive updates within minutes.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-4 text-sm font-bold text-indigo-600 hover:text-indigo-700"
              >
                ← Book Another Service
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Common Inputs */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter patient full name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Contact Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                />
              </div>

              {/* Service-Specific Conditional Inputs */}
              {activeTab === 'doctor' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Required Specialty</label>
                  <select
                    name="specialty"
                    required
                    value={formData.specialty}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  >
                    <option value="">Select Specialty</option>
                    <option value="general-physician">General Physician</option>
                    <option value="pediatrician">Pediatrician (Child Care)</option>
                    <option value="dermatologist">Dermatologist (Skin Expert)</option>
                    <option value="cardiologist">Cardiologist</option>
                  </select>
                </div>
              )}

              {activeTab === 'physio' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Primary Condition</label>
                  <select
                    name="condition"
                    required
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  >
                    <option value="">Select Primary Concern</option>
                    <option value="orthopedic">Orthopedic (Back/Joint Pain)</option>
                    <option value="neurological">Neurological Rehabilitation</option>
                    <option value="post-surgical">Post-Surgical Recovery</option>
                    <option value="sports-injury">Sports Injury Rehabilitation</option>
                  </select>
                </div>
              )}

              {activeTab === 'lab' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Diagnostic Package</label>
                  <select
                    name="testType"
                    required
                    value={formData.testType}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  >
                    <option value="">Select Lab Test / Package</option>
                    <option value="cbc">Complete Blood Count (CBC)</option>
                    <option value="lipid-profile">Lipid Profile (Cholesterol)</option>
                    <option value="diabetes-screening">Diabetes Screening (HbA1c)</option>
                    <option value="full-body">Premium Full Body Health Checkup</option>
                  </select>
                </div>
              )}

              {/* Date & Time Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Preferred Slot</label>
                  <select
                    name="timeSlot"
                    required
                    value={formData.timeSlot}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  >
                    <option value="">Select Time</option>
                    <option value="morning">Morning (08 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 04 PM)</option>
                    <option value="evening">Evening (04 PM - 08 PM)</option>
                  </select>
                </div>
              </div>

              {/* Address Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Full Address (For Home Visit/Sample Collection)</label>
                <textarea
                  name="address"
                  required
                  rows={3}
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your complete doorstep address"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none"
                />
              </div>

              {/* Submission CTA */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition duration-200 shadow-lg text-center text-sm uppercase tracking-wider"
              >
                Confirm {activeTab} Request
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}

// Main page wrapper with fallback container for Next.js App Router hooks optimization
export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 text-slate-500 font-mono text-xs">
        INITIALIZING_RELIEFIO_ROUTING_ENGINE...
      </div>
    }>
      <BookingPortalContent />
    </Suspense>
  );
}