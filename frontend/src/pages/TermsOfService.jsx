import React from 'react';

const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6 text-slate-300">
      <div className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-3xl shadow-2xl">
        <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Terms of Service</h1>
        <p className="text-indigo-400 font-medium mb-8">Effective Date: April 2026</p>
        
        <div className="space-y-10 leading-relaxed text-slate-400">
          
          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm italic">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the <span className="text-indigo-400 font-bold">Watercooler</span> platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not access the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm italic">2. Professional Conduct</h2>
            <p className="mb-4">
              Watercooler is designed strictly for <strong>professional team bonding</strong>. Users agree to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-800/40 p-4 rounded-2xl border border-white/5">
                <span className="text-green-400 font-bold block mb-1">Do:</span>
                Engage in respectful, inclusive, and professional dialogue during match sessions.
              </div>
              <div className="bg-slate-800/40 p-4 rounded-2xl border border-red-500/20">
                <span className="text-red-400 font-bold block mb-1">Don't:</span>
                Record sessions without consent or use the platform for harassment of any kind.
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm italic">3. Account Security</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account. We utilize <strong>JSON Web Tokens (JWT)</strong> to secure your sessions, but ultimate account safety depends on your local password hygiene.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm italic">4. Service Limitations</h2>
            <p>
              Watercooler is a productivity-enhancing tool provided "as is." While we strive for 100% uptime for our matching algorithms, we do not guarantee uninterrupted service during server maintenance or third-party API outages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm italic">5. Termination</h2>
            <p>
              We reserve the right to suspend or terminate access to any user who violates the <strong>Professional Conduct</strong> guidelines outlined in Section 2, without prior notice.
            </p>
          </section>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 Watercooler Project by Mohana Priya</p>
            <div className="flex gap-6 text-xs uppercase tracking-widest font-bold">
              <a href="/privacy" className="hover:text-indigo-400 transition-colors">Privacy</a>
              <a href="/contact" className="hover:text-indigo-400 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;