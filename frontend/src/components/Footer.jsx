import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0f172a] border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Copyright Section */}
        <div className="text-slate-500 text-sm font-medium text-center md:text-left">
          © 2026 <span className="text-slate-300">Watercooler AI</span>. All rights reserved.
        </div>

        {/* Link Section */}
        <div className="flex space-x-6 text-xs md:text-sm font-medium">
          <Link to="/privacy" className="text-slate-500 hover:text-indigo-400 transition">Privacy Policy</Link>
          <Link to="/terms" className="text-slate-500 hover:text-indigo-400 transition">Terms of Service</Link>
          <Link to="/contact" className="text-slate-500 hover:text-indigo-400 transition">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;