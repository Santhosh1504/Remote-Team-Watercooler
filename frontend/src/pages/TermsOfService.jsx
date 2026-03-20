import React from 'react';

const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6 text-slate-300">
      <div className="bg-slate-800/20 border border-slate-800 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
        <h1 className="text-3xl font-bold text-white mb-8 border-b border-slate-700 pb-4">Terms of Service</h1>
        <div className="space-y-6">
          <p>Welcome to Watercooler. By using our service, you agree to these terms...</p>
          <h2 className="text-xl font-semibold text-indigo-400">User Agreement</h2>
          <p>Please use this platform for professional team bonding only.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;