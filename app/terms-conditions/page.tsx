// app/terms-conditions/page.tsx

export const metadata = {
  title: "Terms & Conditions | Reliefio Health Tech",
  description: "Review the standard terms and conditions governing the usage of the Reliefio Health Tech portal and services.",
};

export default function TermsConditionsPage() {
  const lastUpdated = "June 17, 2026";

  return (
    <div className="w-full bg-slate-50 text-slate-900 font-sans antialiased py-16 px-6 sm:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
        
        {/* Document Header */}
        <div className="border-b border-slate-100 pb-6 mb-8 space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Terms & Conditions
          </h1>
          <p className="text-sm text-slate-500 font-mono">
            Last Updated: {lastUpdated}
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">1. Agreement to Terms</h2>
            <p>
              By accessing and using the web platform (<span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">reliefiohealth.com</span>) or any synchronized application services operated by Reliefio Health Tech, you agree to comply with and be bound by these corporate terms and conditions. If you disagree with any part of these terms, you must terminate access immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">2. Nature of Services and Limitation of Liability</h2>
            <p>
              Reliefio Health Tech operates an advanced digital dispatch routing framework. We facilitate on-demand scheduling for medical consultations, certified physiotherapists, and diagnostic lab test samplings:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Our 30-minute diagnostic response threshold represents our operational target, which may fluctuate based on local traffic anomalies or critical climate scenarios.</li>
              <li>Reliefio is an aggregator platform. Independent clinical providers, certified doctors, and external NABL laboratories are entirely responsible for their medical advice, physical actions, and structural report metrics.</li>
              <li><strong className="text-slate-950">Emergency Notice:</strong> Reliefio is not an emergency medical intervention system. In case of severe, life-threatening crises, please contact direct ambulance emergency networks immediately.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">3. B2B Partner Onboarding and Compliance</h2>
            <p>
              Healthcare professionals registering through our specialized Partner Onboarding Portal (Doctors, Physiotherapists, Lab Owners) must guarantee absolute precision regarding their submitted data vectors:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Practitioners must hold active, clear state council or national board medical licenses (MCI, BPT registrations, or equivalent government lab certifications).</li>
              <li>Any falsified credentials discovered during our verification process will trigger immediate database removal and asset termination.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">4. User Booking Integrity</h2>
            <p>
              When utilizing our dynamic booking system, users agree to provide clear, authentic contact nodes, patient identification, and complete doorstep location coordinates. Reliefio reserves the right to suspend or block profiles that repeatedly trigger fraudulent or spam booking signals.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">5. System Intellectual Property</h2>
            <p>
              All software interfaces, web portal wireframes, design elements, CSS frameworks, layouts, text content, and underlying synchronization source code are the exclusive intellectual property of Reliefio Health Tech. No asset may be copied, reverse-engineered, or redeployed without written clearance from our executive board.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">6. Jurisdictional Governance</h2>
            <p>
              These operating principles and corporate conditions are governed by and construed in accordance with the laws of India. Any legal disputes or claims arising out of the system usage shall be subject to the exclusive jurisdiction of the competent courts in Lucknow, Uttar Pradesh.
            </p>
          </section>

          {/* Corporate Compliance Stamp */}
          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div>© 2026 Reliefio Health Tech • Operations Control</div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-950" />
              Legal Architecture V1.0
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}