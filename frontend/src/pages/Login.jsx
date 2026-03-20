import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await loginUser(formData);
      login(response.data.user, response.data.token);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed. Please check your email/password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4">
      {/* Glassmorphism Card */}
      <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700 p-8 md:p-12 rounded-3xl w-full max-w-md shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-white tracking-tight">Login</h2>
          <p className="text-slate-400 mt-2">Welcome back to the Watercooler</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-6 text-sm text-center animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Work Email</label>
            <input 
              name="email"
              type="email" 
              required
              className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter Your Mail Address"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Password</label>
            <input 
              name="password"
              type="password" 
              required
              className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter Your Password"
              onChange={handleChange}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full py-4 text-lg shadow-indigo-500/10"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-8 text-center text-slate-400">
          New teammate? <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-bold transition">Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;