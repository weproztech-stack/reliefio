// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 font-sans">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 sm:px-12 lg:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1: Brand Identifier */}
        <div className="space-y-4">
          <Link href="/" className="inline-block text-white text-2xl font-black tracking-tight">
            Reliefio<span className="text-indigo-500">.</span>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
            High-performance healthcare ecosystem delivering instant consultations, expert physical therapy, and diagnostic services directly to you.
          </p>
          <div className="pt-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">All Systems Operational</span>
          </div>
        </div>

        {/* Column 2: Medical Services */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/booking?type=doctor" className="hover:text-indigo-400 transition-colors">
                Doctor Consultation
              </Link>
            </li>
            <li>
              <Link href="/booking?type=physio" className="hover:text-indigo-400 transition-colors">
                Physiotherapy
              </Link>
            </li>
            <li>
              <Link href="/booking?type=lab" className="hover:text-indigo-400 transition-colors">
                Lab Diagnostics
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: B2B Partner Portal */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Join Network</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/onboard?role=doctor" className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5">
                Onboard as Doctor <span className="text-xs bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">Live</span>
              </Link>
            </li>
            <li>
              <Link href="/onboard?role=physio" className="hover:text-emerald-400 transition-colors">
                Onboard as Physio
              </Link>
            </li>
            <li>
              <Link href="/onboard?role=lab" className="hover:text-emerald-400 transition-colors">
                Register Diagnostic Lab
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Corporate & Content */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-indigo-400 transition-colors">
                About Our Vision
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-indigo-400 transition-colors">
                Medical Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-indigo-400 transition-colors">
                Contact Support
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Sub-Footer Bar */}
      <div className="border-t border-slate-900 bg-slate-950/60 py-6 px-6 sm:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} Reliefio Health Tech. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}