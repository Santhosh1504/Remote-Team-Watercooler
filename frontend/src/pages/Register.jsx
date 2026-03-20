import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';
import Button from '../components/Button';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      alert("Registration Successful! Please Login.");
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed. Try again.");
    }
  };

  return (
    <div className="flex justify-center items-center py-10 min-h-[80vh]">
      <div className="bg-slate-800/50 p-10 rounded-2xl border border-slate-700 w-full max-w-lg shadow-2xl backdrop-blur-md">
        <h2 className="text-3xl font-bold text-white mb-2 text-center">Create Account</h2>
        <p className="text-slate-400 text-center mb-8">Join the remote teammate community</p>
        
        {error && <div className="bg-red-500/10 text-red-500 p-3 rounded-lg mb-6 text-center border border-red-500/20">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
            <input 
              name="name"
              type="text" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
              placeholder="Enter Your Name"
              onChange={handleChange}
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
            <input 
              name="email"
              type="email" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
              placeholder="Enter Your Mail Address"
              onChange={handleChange}
              required 
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <input 
                name="password"
                type="password" 
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                placeholder="Create Strong Password"
                onChange={handleChange}
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Confirm</label>
              <input 
                name="confirmPassword"
                type="password" 
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                placeholder="Confirm Password"
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          <Button type="submit" className="w-full mt-4 py-4">Create Account</Button>
        </form>

        <p className="mt-8 text-center text-slate-400">
          Already have an account? <Link to="/login" className="text-indigo-400 hover:underline font-semibold">Sign in here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;