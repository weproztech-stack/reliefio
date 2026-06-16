// app/page.tsx
import Link from 'next/link';

// Services Data Matrix (Dynamic Architecture ready)
const services = [
  {
    id: 'doctor',
    icon: '🩺',
    title: 'Specialist Consultation',
    description: 'Connect with verified top specialists instantly or schedule a priority home visit.',
    link: '/booking?type=doctor',
  },
  {
    id: 'physio',
    icon: '🩻',
    title: 'Expert Physiotherapy',
    description: 'Certified physiotherapists for personalized rehabilitation and pain management at your doorstep.',
    link: '/booking?type=physio',
  },
  {
    id: 'lab',
    icon: '🔬',
    title: 'Lab Diagnostics',
    description: 'Ultra-fast 30-minute sample collection with automated, secure, and accurate digital reports.',
    link: '/booking?type=lab',
  },
];

export default function HomePage() {
  return (
    <div className="w-full bg-slate-50 text-slate-900 antialiased">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-24 px-6 sm:px-12 lg:px-16">
        {/* Ambient background glow effect */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-400/20 px-4 py-1.5 rounded-full text-sm font-medium text-indigo-300">
              ⚡ Democratizing High-Performance Healthcare
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
              Healthcare at <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Your Fingertips
              </span>
            </h1>
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Instant Doctor consultations, expert Physiotherapists, and rapid Lab Diagnostics delivered to your home in 30 minutes. Experience a medical portal that outperforms traditional apps.
            </p>
            
            {/* Quick Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                href="/booking?type=doctor" 
                className="group relative flex items-center justify-center bg-white text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl hover:bg-slate-100 transition duration-200 text-center"
              >
                Book Doctor
                <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
              </Link>
              <Link 
                href="/booking?type=physio" 
                className="flex items-center justify-center bg-indigo-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl hover:bg-indigo-700 border border-indigo-500/30 transition duration-200 text-center"
              >
                Book Physio
              </Link>
            </div>
          </div>

          {/* Premium Visual Representation */}
          <div className="hidden lg:flex justify-center relative">
            <div className="w-80 h-80 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-3xl opacity-20 blur-2xl absolute animate-pulse" />
            <div className="relative bg-slate-800/50 border border-slate-700/50 p-8 rounded-3xl shadow-2xl backdrop-blur-sm text-center max-w-sm">
              <span className="text-8xl block filter drop-shadow-md mb-4 animate-bounce">🏥</span>
              <div className="text-sm font-mono text-indigo-400">RELIEFIO_CORE_NODE</div>
              <div className="text-xl font-bold mt-1 text-white">Unified Health Network</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC SERVICES SECTION */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Our Premium Medical Services
          </h2>
          <p className="text-slate-600 text-lg">
            Select a service to initiate an instant smart booking routing mechanism.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-xl hover:border-indigo-500/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center border border-slate-100 group-hover:bg-indigo-50 group-hover:scale-110 transition-all duration-200 mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <Link 
                href={service.link} 
                className="inline-flex items-center font-bold text-indigo-600 hover:text-indigo-700 transition-colors text-sm"
              >
                Book Now <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MULTI-ROLE PARTNER ONBOARDING CTA */}
      <section className="bg-slate-950 text-white py-20 px-6 sm:px-12 lg:px-16 relative overflow-hidden border-t border-slate-800">
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-block bg-emerald-500/10 border border-emerald-500/20 px-4 py-1 rounded-full text-xs font-bold text-emerald-400 uppercase tracking-widest">
            B2B Partner Ecosystem
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Are you a Doctor, Physiotherapist, <br />
            or Lab Diagnostics Partner?
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed">
            Join the Reliefio Health Tech network to manage your practice digitally. Our unified onboarding system synchronizes your parameters directly across both web and mobile app interfaces.
          </p>
          <div className="pt-6">
            <Link 
              href="/onboard" 
              className="inline-flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base sm:text-lg px-10 py-4 rounded-xl shadow-2xl hover:from-emerald-400 hover:to-teal-400 transition duration-200 transform hover:-translate-y-0.5"
            >
              Partner Onboarding Portal
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}