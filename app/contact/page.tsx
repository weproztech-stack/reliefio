"use client";

import { useState } from 'react';

export default function ContactPage() {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Future API node: payload integration for contacting support
    console.log("Contact Request Payload:", formData);
    setIsSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans antialiased py-16 px-6 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            Connect With Support
          </span>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            We are Here to Help
          </h1>
          <p className="text-slate-600 text-lg">
            Have questions about our services, booking engine, or partnership models? Reach out to the Reliefio core team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Corporate Office & Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-950 text-white p-8 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold tracking-tight">Contact Information</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Fill out the communication node form, or reach our executive lines directly.
              </p>

              {/* Info Matrix */}
              <div className="space-y-4 pt-4 text-sm">
                <div className="flex items-start gap-4">
                  <span className="text-xl bg-slate-900 p-2.5 rounded-xl border border-slate-800">📞</span>
                  <div>
                    <div className="font-semibold text-slate-300">Support Helplines</div>
                    <div className="text-slate-400 mt-0.5">+91 522 XXX XXXX</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-xl bg-slate-900 p-2.5 rounded-xl border border-slate-800">✉️</span>
                  <div>
                    <div className="font-semibold text-slate-300">Email Gateway</div>
                    <div className="text-slate-400 mt-0.5">support@reliefiohealth.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-xl bg-slate-900 p-2.5 rounded-xl border border-slate-800">📍</span>
                  <div>
                    <div className="font-semibold text-slate-300">Corporate HQ</div>
                    <div className="text-slate-400 mt-0.5 leading-relaxed">
                      Lucknow, Uttar Pradesh,<br /> India - 226022
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Note */}
              <div className="pt-6 border-t border-slate-900 flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Average response threshold: &lt; 15 minutes
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Communication Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="text-5xl bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center font-bold text-indigo-600 mx-auto border border-indigo-100">
                  ✉️
                </div>
                <h3 className="text-2xl font-extrabold text-slate-950">Message Dispatched!</h3>
                <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-slate-950">{formData.name}</strong>. Your communication payload has been securely routed to our operations queue.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'general', message: '' });
                  }}
                  className="mt-4 text-sm font-bold text-indigo-600 hover:text-indigo-700"
                >
                  ← Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter full name"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Mobile Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="10-digit number"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Email Address</label>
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
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Inquiry Department</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    >
                      <option value="general">General Support</option>
                      <option value="booking">Booking Discrepancy</option>
                      <option value="partner">B2B Partner Onboarding</option>
                      <option value="tech">Technical/API Issue</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Message / Description</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your inquiry details here..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition duration-200 shadow-md text-center text-sm uppercase tracking-wider"
                >
                  Submit Inquiry Node
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}