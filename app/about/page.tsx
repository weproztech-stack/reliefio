// app/about/page.tsx
import Link from 'next/link';

export const metadata = {
  title: "About Our Vision | Reliefio Health Tech",
  description: "Learn about Reliefio's mission to democratize high-performance healthcare with 30-minute diagnostics and expert care.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-slate-50 text-slate-900 font-sans antialiased">
      
      {/* 1. HERO VISION HEADER */}
      <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white py-20 px-6 sm:px-12 lg:px-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-10">
          <div className="absolute top-12 right-12 w-72 h-72 bg-indigo-500 rounded-full blur-3xl animate-pulse" />
        </div>
        
        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Our Corporate Narrative
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
            Democratizing <br /> High-Performance Healthcare
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed pt-2">
            Reliefio is accelerating clinical accessibility by integrating state-of-the-art technological architecture with on-demand healthcare execution.
          </p>
        </div>
      </section>

      {/* 2. MISSION & VISION CORE MATRIX */}
      <section className="max-w-7xl mx-auto py-20 px-6 sm:px-12 lg:px-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Mission Box */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/60 shadow-sm space-y-4 hover:shadow-md transition duration-300">
          <div className="text-3xl bg-indigo-50 w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-indigo-600">
            🎯
          </div>
          <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">Our Mission</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            To break down the geographical and structural barriers of traditional medical systems. We deliver critical home diagnostics within <strong className="text-indigo-600 font-semibold">30 minutes</strong>, instantly connect users with top clinical specialists, and make professional physical rehabilitation accessible right at the patient’s doorstep.
          </p>
        </div>

        {/* Vision Box */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/60 shadow-sm space-y-4 hover:shadow-md transition duration-300">
          <div className="text-3xl bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-emerald-600">
            👁️
          </div>
          <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">Our Vision</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            To build India’s most robust, high-speed health-tech network where web, mobile, and emergency nodes function as a unified ecosystem. We envision a future where patient data syncs flawlessly, onboarding is completely open for verified medical professionals, and expert healthcare is never more than a click away.
          </p>
        </div>

      </section>

      {/* 3. FOUNDERS & EXECUTIVE LEADERSHIP */}
      <section className="bg-white border-y border-slate-200/60 py-20 px-6 sm:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Meet the Founders
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              The technical mastermind and the clinical expert driving Reliefio Health Tech forward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            
            {/* Founder 1: Mohammad Atif */}
            <div className="group space-y-4 text-center md:text-left bg-slate-50/50 p-6 sm:p-8 rounded-2xl border border-slate-100 hover:border-indigo-500/20 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-950 flex flex-col items-center justify-center text-white font-black mx-auto md:mx-0 shadow-lg tracking-wider">
                <span className="text-2xl">MA</span>
                <span className="text-[10px] opacity-60 font-mono">BCA | MCA</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-slate-950">Mohammad Atif</h4>
                <div className="text-xs uppercase tracking-widest text-indigo-600 font-extrabold">
                  Founder & Tech Lead
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Heading the full-stack architectural framework, server infrastructure, and deployment pipelines at Reliefio. Leveraging an intensive computer science foundation, Atif is building a scalable, resilient web portal designed to structurally outperform standard application runtimes.
              </p>
            </div>

            {/* Founder 2: Zaid Zaheer */}
            <div className="group space-y-4 text-center md:text-left bg-slate-50/50 p-6 sm:p-8 rounded-2xl border border-slate-100 hover:border-emerald-500/20 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-950 flex flex-col items-center justify-center text-white font-black mx-auto md:mx-0 shadow-lg tracking-wider">
                <span className="text-2xl">ZZ</span>
                <span className="text-[10px] opacity-60 font-mono">BPT</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-slate-950">Zaid Zaheer</h4>
                <div className="text-xs uppercase tracking-widest text-emerald-600 font-extrabold">
                  Co-Founder & Clinical Lead
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Overseeing physical therapy strategies, medical compliance, and practitioner networking. With a specialized medical background in physical therapy, Zaid ensures that Reliefio’s rehabilitation blueprints maintain high clinical standards for on-demand doorstep execution.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION CONTAINER */}
      <section className="py-20 px-6 sm:px-12 lg:px-16 text-center max-w-4xl mx-auto">
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Ready to experience next-generation health-tech?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Whether you want to schedule an urgent diagnostic checkup or want to onboard your healthcare practice, we have automated systems waiting for you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link 
              href="/booking" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-md text-sm"
            >
              Book Medical Service
            </Link>
            <Link 
              href="/onboard" 
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl transition shadow-md text-sm"
            >
              Join Network As Partner
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}