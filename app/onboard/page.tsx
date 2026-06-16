"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function OnboardingPortalContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Parsing role context from URL (?role=doctor, etc.)
  const roleParam = searchParams.get('role');
  const [activeRole, setActiveRole] = useState<'doctor' | 'physio' | 'lab'>('doctor');

  useEffect(() => {
    if (roleParam === 'doctor' || roleParam === 'physio' || roleParam === 'lab') {
      setActiveRole(roleParam);
    }
  }, [roleParam]);

  // Syncing URL parameters smoothly
  const handleRoleChange = (role: 'doctor' | 'physio' | 'lab') => {
    setActiveRole(role);
    router.push(`/onboard?role=${role}`, { scroll: false });
  };

  // Shared Master Form State mapping with backend API payload schema
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    licenseNumber: '',
    qualification: '', // MCI/BPT/Lab details
    city: 'Lucknow',  // Default operation hub
    labTestsOffered: '', // Specific to Lab diagnostics
    clinicAddress: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    // Dynamic Payload Structure matching your backend integration contract
    const apiPayload = {
      role: activeRole,
      ...formData,
    };

    try {
      // Future API connection point:
      // const res = await fetch('YOUR_BACKEND_API_URL/onboard', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(apiPayload)
      // });
      
      console.log("Routing B2B Onboarding Payload to backend:", apiPayload);
      
      // Simulating API latency resolution
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setStatus({ 
        success: true, 
        message: `Registration pipeline activated! Our compliance team will verify your ${activeRole === 'lab' ? 'facility' : 'credentials'} within 24 hours.` 
      });
    } catch (error) {
      setStatus({ success: false, message: "Gateway error. Synchronization failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans antialiased py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Portal Header */}
        <div className="text-center mb-10 space-y-3">
          <span className="text-xs font-black bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
            B2B Network Expansion
          </span>
          <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Partner Onboarding Portal
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-lg mx-auto">
            Register your medical practice or facility. Your registration profile will instantly sync across the web portal and live mobile applications.
          </p>
        </div>

        {/* Dynamic Role Selector Tab Matrix */}
        <div className="bg-slate-200/60 p-1.5 rounded-2xl grid grid-cols-3 gap-1.5 mb-8 text-center border border-slate-200">
          <button
            type="button"
            onClick={() => handleRoleChange('doctor')}
            className={`py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeRole === 'doctor'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🩺 Medical Doctor
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('physio')}
            className={`py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeRole === 'physio'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🩻 Physio Expert
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('lab')}
            className={`py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeRole === 'lab'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🔬 Diagnostic Lab
          </button>
        </div>

        {/* Main Onboarding Interactive Card */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
          
          {status?.success ? (
            <div className="text-center py-8 space-y-4">
              <div className="text-5xl bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center font-bold text-emerald-600 mx-auto border border-emerald-100 animate-pulse">
                ✓
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950">Application Submitted</h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">
                {status.message}
              </p>
              <button
                type="button"
                onClick={() => setStatus(null)}
                className="mt-4 text-sm font-bold text-indigo-600 hover:text-indigo-700"
              >
                ← Onboard Another Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {status?.success === false && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold border border-red-100">
                  ⚠️ {status.message}
                </div>
              )}

              {/* SECTION A: Core Profile Data */}
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-sm font-extrabold text-slate-950 uppercase tracking-wider mb-4 text-indigo-600">
                  1. General Identification
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {activeRole === 'lab' ? 'Laboratory Facility Name' : 'Professional Full Name'}
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder={activeRole === 'lab' ? "e.g., Reliefio Diagnostics Hub" : "e.g., Dr. Name"}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Official Mobile Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="10-digit primary number"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Email Architecture Node</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* SECTION B: Clinical Context & Dynamic Verification */}
              <div>
                <h4 className="text-sm font-extrabold text-slate-950 uppercase tracking-wider mb-4 text-indigo-600">
                  2. Licensing & Clinical Credentials
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {activeRole === 'lab' ? 'NABL / Government Reg Number' : 'Medical License Number (MCI / State Council)'}
                    </label>
                    <input
                      type="text"
                      name="licenseNumber"
                      required
                      value={formData.licenseNumber}
                      onChange={handleInputChange}
                      placeholder="e.g., REG-XXXXXXXX"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {activeRole === 'lab' ? 'Lab Specialization' : 'Highest Qualification'}
                    </label>
                    <input
                      type="text"
                      name="qualification"
                      required
                      value={formData.qualification}
                      onChange={handleInputChange}
                      placeholder={activeRole === 'doctor' ? "e.g., MD, MBBS, MS" : activeRole === 'physio' ? "e.g., BPT, MPT" : "e.g., Pathology, Biochemistry"}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Clinical Experience (Years)</label>
                    <input
                      type="number"
                      name="experience"
                      required
                      min="0"
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="e.g., 5"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Operational Hub (City)</label>
                    <input
                      type="text"
                      name="city"
                      disabled
                      value={formData.city}
                      className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-500 cursor-not-allowed font-medium"
                    />
                  </div>
                </div>

                {/* Conditional Fields Specific to Diagnostic Labs */}
                {activeRole === 'lab' && (
                  <div className="mt-4 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Available Test Clusters / Machinery Profiles</label>
                    <textarea
                      name="labTestsOffered"
                      required
                      rows={2}
                      value={formData.labTestsOffered}
                      onChange={handleInputChange}
                      placeholder="e.g., Hematology full profiles, Diabetes HbA1c automated analyzer, Thyroid panels..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none"
                    />
                  </div>
                )}

                <div className="mt-4 space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Complete Clinic / Facility Location Address</label>
                  <textarea
                    name="clinicAddress"
                    required
                    rows={3}
                    value={formData.clinicAddress}
                    onChange={handleInputChange}
                    placeholder="Enter complete infrastructure address details..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA Trigger Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-950 hover:bg-slate-900 text-white font-black py-4 rounded-xl transition duration-200 shadow-xl text-center text-sm uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'SYNCHRONIZING_API_NODES...' : `Register as Reliefio ${activeRole}`}
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}

// Global page interface wrapped in Suspense state logic for client runtime injection safety
export default function OnboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 text-slate-500 font-mono text-xs">
        LOADING_ONBOARDING_CORE_GATEWAY...
      </div>
    }>
      <OnboardingPortalContent />
    </Suspense>
  );
}