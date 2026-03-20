import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';
import axios from 'axios';

const Home = () => {
  const { user } = useContext(AuthContext);
  const [isSearching, setIsSearching] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);
  const navigate = useNavigate();

  const handleFindMatch = async () => {
    setIsSearching(true);
    setMatchedUser(null);

    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.get('http://127.0.0.1:5000/api/match/random', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setTimeout(() => {
        if (response.data.success) {
          setMatchedUser(response.data);
        } else {
          alert(response.data.message || "No teammates found. Try registering another account!");
        }
        setIsSearching(false);
      }, 1500);

    } catch (error) {
      setIsSearching(false);
      console.error("Connection Error Trace:", error);
      
      if (error.code === "ERR_NETWORK") {
        alert("Backend Not Responding! Confirm your server terminal says 'Server is strictly running on Port: 5000'");
      } else {
        alert(error.response?.data?.message || "Something went wrong. Check console.");
      }
    }
  };

  const handleJoinCall = () => {
    if (matchedUser) {
      navigate('/video', { state: { matchName: matchedUser.name } });
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-700">
      
      {/* Welcome Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-7xl font-black text-white mb-4 tracking-tighter">
          HELLO, <span className="text-indigo-500 uppercase">{user?.name || 'User'}</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-medium tracking-wide">
          Ready for a quick 5-minute coffee break?
        </p>
      </div>

      {/* Matching Card */}
      <div className="w-full max-w-2xl bg-slate-800/20 border border-slate-800 rounded-[3rem] p-10 md:p-16 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
        
        {!matchedUser ? (
          <div className="text-center py-6">
            <div className={`text-7xl mb-8 inline-block ${isSearching ? 'animate-bounce' : 'animate-pulse'}`}>
              ☕
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">
              {isSearching ? 'Finding someone available...' : 'Take a break from code?'}
            </h2>
            
            <Button 
              onClick={handleFindMatch} 
              disabled={isSearching}
              className={`px-14 py-4 text-lg font-extrabold rounded-2xl transition-all active:scale-95 ${
                isSearching ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 shadow-xl shadow-indigo-500/20'
              }`}
            >
              {isSearching ? 'Searching...' : 'Find a Teammate'}
            </Button>
          </div>
        ) : (
          <div className="text-center animate-in zoom-in duration-300">
            <div className="relative inline-block mb-8">
              <div className="w-28 h-28 bg-indigo-600 rounded-full flex items-center justify-center text-4xl font-black text-white shadow-2xl shadow-indigo-500/40">
                {matchedUser.name.charAt(0)}
              </div>
              <div className="absolute bottom-1 right-1 w-7 h-7 bg-green-500 border-4 border-[#0f172a] rounded-full shadow-lg"></div>
            </div>

            <h2 className="text-4xl font-black text-white mb-2 italic tracking-tighter uppercase">It's a Match!</h2>
            <p className="text-slate-300 mb-10 text-xl font-medium">
              You're taking a break with <span className="text-indigo-400 font-bold">{matchedUser.name}</span>
              <br />
              <span className="text-xs text-slate-500 uppercase tracking-[0.3em] font-bold">{matchedUser.role || 'Teammate'}</span>
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button onClick={handleJoinCall} className="px-12 py-4 bg-green-600 hover:bg-green-500 border-none text-white font-bold rounded-xl shadow-lg shadow-green-500/20">
                Join Call
              </Button>
              <Button onClick={() => setMatchedUser(null)} variant="secondary" className="px-12 py-4 border-slate-700 hover:bg-slate-800 text-slate-400 font-bold rounded-xl">
                Skip
              </Button>
            </div>
          </div>
        )}

        {/* Decorative background element */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Home;