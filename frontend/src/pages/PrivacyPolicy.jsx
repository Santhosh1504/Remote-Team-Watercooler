import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6 text-slate-300">
      <div className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-3xl shadow-2xl">
        <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Privacy Policy</h1>
        <p className="text-indigo-400 font-medium mb-8">Last Updated: April 2026</p>
        
        <div className="space-y-10 leading-relaxed text-slate-400">
          
          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm">1. Introduction</h2>
            <p>
              At <span className="text-indigo-400 font-bold">Watercooler</span>, we operate on the principle of <strong>Data Minimization</strong>. 
              This policy outlines our commitment to protecting the digital identity of remote professionals.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm">2. Data We Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><span className="text-slate-200 font-semibold">Account Information:</span> Name, professional role, and encrypted authentication credentials.</li>
              <li><span className="text-slate-200 font-semibold">Usage Metadata:</span> Matching frequency and session timestamps to improve the matching algorithm.</li>
              <li><span className="text-slate-200 font-semibold">Technical Data:</span> IP addresses are logged solely for security and rate-limiting purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm">3. Information Security</h2>
            <p>
              We implement industry-standard security measures including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-slate-800/40 p-4 rounded-2xl border border-white/5">
                <span className="text-indigo-400 font-bold block mb-1">End-to-End Encryption</span>
                Sensitive data is hashed using salt-based algorithms (Bcrypt).
              </div>
              <div className="bg-slate-800/40 p-4 rounded-2xl border border-white/5">
                <span className="text-indigo-400 font-bold block mb-1">JWT Authentication</span>
                Secure, time-limited tokens for session management.
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm">4. Data Sharing & Disclosure</h2>
            <p>
              Your profile is only visible to a teammate <strong>at the moment of a successful match</strong>. 
              We do not utilize third-party trackers, and we never sell user data to advertisers or external brokers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3 uppercase tracking-widest text-sm">5. User Rights</h2>
            <p>
              Under global data protection laws, you have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Request a copy of your stored data.</li>
              <li>Request immediate deletion of your account and all associated records.</li>
              <li>Toggle "Invisible Mode" to opt-out of the matching pool.</li>
            </ul>
          </section>

          <div className="pt-8 border-t border-slate-800 text-center">
            <p className="text-sm italic">For privacy-related inquiries, contact <span className="text-white font-mono">privacy@watercooler.io</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;