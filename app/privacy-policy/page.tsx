// app/privacy-policy/page.tsx

export const metadata = {
  title: "Privacy Policy | Reliefio Health Tech",
  description: "Read the Privacy Policy of Reliefio Health Tech to understand how we protect and manage your personal and medical data.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "June 17, 2026";

  return (
    <div className="w-full bg-slate-50 text-slate-900 font-sans antialiased py-16 px-6 sm:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
        
        {/* Document Header */}
        <div className="border-b border-slate-100 pb-6 mb-8 space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 font-mono">
            Last Updated: {lastUpdated}
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">1. Scope and Introduction</h2>
            <p>
              Welcome to Reliefio Health Tech. We are committed to protecting your personal information and your right to privacy. This Privacy Policy governs the privacy practices of our unified health network, including our web portal (<span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">reliefiohealth.com</span>) and synchronization nodes connected across mobile application interfaces.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">2. Information We Collect</h2>
            <p>
              To deliver premium healthcare scheduling and rapid diagnostic delivery within our 30-minute threshold, we process data within the following clusters:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li><strong className="text-slate-950">Patient Identification:</strong> Full name, contact number, electronic mail address, and doorstep physical address for sample collections or physical home visits.</li>
              <li><strong className="text-slate-950">Clinical & Health Data:</strong> Symptoms, requested medical specialties, physiotherapy requirements, and automated diagnostic lab report payloads.</li>
              <li><strong className="text-slate-950">B2B Partner Credentials:</strong> Medical license numbers, qualification benchmarks (MCI, BPT, etc.), NABL registration codes for laboratory facilities, and practitioner operational data.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">3. How We Use Your Data</h2>
            <p>
              Your data is processed strictly to maintain architectural performance and clinical dispatch efficiency:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>To initialize and route your booking requests to verified medical practitioners or labs.</li>
              <li>To synchronize onboarding data pipelines seamlessly across web dashboards and mobile instances.</li>
              <li>To generate secure, automated digital reports and deliver them safely to authorized accounts.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">4. Data Security and Storage</h2>
            <p>
              We implement advanced structural safeguards to prevent unauthorized access, alteration, or disclosure of sensitive medical payloads. All transactional records and diagnostic results are transmitted using modern encryption protocols and kept securely on cloud-hosted database server environments.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">5. Third-Party Sharing Limits</h2>
            <p>
              Reliefio Health Tech does not sell, trade, or lease personal or medical user profiles. Data is exclusively shared with the specific verified medical doctor, certified physiotherapist, or NABL lab partner selected during your active booking workflow to fulfill the designated medical service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">6. User Rights & Data Erasure</h2>
            <p>
              Users hold full governance over their saved parameters. You can request structural modifications, report retrieval, or complete data erasure from our production queues at any time by contacting our system administrative hub via <span className="text-indigo-600 hover:underline font-medium">support@reliefiohealth.com</span>.
            </p>
          </section>

          {/* Corporate Compliance Stamp */}
          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div>© 2026 Reliefio Health Tech • Compliance Node</div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              Secure Framework V1.0
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}