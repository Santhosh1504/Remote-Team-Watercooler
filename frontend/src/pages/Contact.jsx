import React from 'react';
import Button from '../components/Button';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Contact <span className="text-indigo-500">Us</span>
        </h1>
        <p className="text-slate-400 text-lg">
          Need help with your virtual watercooler? We're here for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Info Card */}
        <div className="bg-slate-800/30 border border-slate-700 p-8 rounded-3xl backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
          
          <div className="space-y-6">
            <div>
              <p className="text-indigo-400 font-semibold mb-1">Email</p>
              <p className="text-slate-300">support@watercooler.ai</p>
            </div>
            <div>
              <p className="text-indigo-400 font-semibold mb-1">Office</p>
              <p className="text-slate-300 text-sm">
                Chennai, Tamil Nadu, India
              </p>
            </div>
            <div>
              <p className="text-indigo-400 font-semibold mb-1">Follow Us</p>
              <p className="text-slate-300">@WatercoolerAI</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-4">
          <div>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>
          <div>
            <textarea 
              rows="4" 
              placeholder="Your Message" 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
            ></textarea>
          </div>
          <Button className="w-full">Send Message</Button>
        </form>
      </div>
    </div>
  );
};

export default Contact;