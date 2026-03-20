import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6 text-slate-300">
      <div className="bg-slate-800/20 border border-slate-800 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
        <h1 className="text-3xl font-bold text-white mb-8 border-b border-slate-700 pb-4">Privacy Policy</h1>
        
        <div className="space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-3">Data Collection</h2>
            <p>We only collect your name, work email, and professional role to facilitate better matching with your teammates.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-3">How We Use Data</h2>
            <p>Your data is used solely for authentication and to show your profile to the person you are matched with during a break.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-3">Third Parties</h2>
            <p>We do not sell your personal information to third parties. Your privacy is our priority.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;