import React, { useState, useContext, useEffect } from 'react'; // 1. useEffect-a import pannanum
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';
import axios from 'axios';

const Home = () => {
  const { user } = useContext(AuthContext);
  const [isSearching, setIsSearching] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);
  const navigate = useNavigate();

  // --- NEW SLOT MACHINE LOGIC START ---
  const [displayIcon, setDisplayIcon] = useState("☕");
  const icons = ["⚡", "👔", "💻", "🎨", "🚀", "☕", "🍕", "🥤"];

  useEffect(() => {
    if (isSearching) {
      const interval = setInterval(() => {
        setDisplayIcon(icons[Math.floor(Math.random() * icons.length)]);
      }, 150); // Every 150ms icon maarum
      return () => clearInterval(interval);
    } else {
      setDisplayIcon("☕"); // Search mudinjadhum default icon-ku vandhudum
    }
  }, [isSearching]);
  // --- NEW SLOT MACHINE LOGIC END ---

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
          alert(response.data.message || "No teammates found.");
        }
        setIsSearching(false);
      }, 2000); // Animation paarkkuradhukkaga duration konjam ethirukkaen

    } catch (error) {
      setIsSearching(false);
      console.error(error);
    }
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Mesh Gradients */}
      <div className="fixed inset-0 -z-10 bg-slate-950">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-7xl font-black text-white mb-4 tracking-tighter">
            HELLO, <span className="text-indigo-500 uppercase">{user?.name || 'User'}</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium">
            Ready for a quick 5-minute coffee break?
          </p>
        </div>

        {/* Matching Card */}
        <div className="w-full max-w-2xl bg-slate-900/40 border border-white/10 rounded-[3rem] p-10 md:p-16 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
          
          {!matchedUser ? (
            <div className="text-center py-6">
              {/* --- UPDATED ICON HERE --- */}
              <div className={`text-7xl mb-8 inline-block transition-all duration-150 ${isSearching ? 'scale-110' : 'scale-100'}`}>
                {displayIcon} 
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">
                {isSearching ? 'Scanning Teammates...' : 'Take a break from code?'}
              </h2>
              
              <Button 
                onClick={handleFindMatch} 
                disabled={isSearching}
                className={`px-14 py-4 text-lg font-extrabold rounded-2xl transition-all active:scale-95 ${
                  isSearching ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 shadow-xl shadow-indigo-500/20 bg-indigo-600 text-white'
                }`}
              >
                {isSearching ? 'Searching...' : 'Find a Teammate'}
              </Button>
            </div>
          ) : (
            // Match Found View... (Unga existing code matching matchedUser layout)
            <div className="text-center animate-in zoom-in duration-300">
               <div className="relative inline-block mb-8">
                <div className="w-28 h-28 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-4xl font-black text-white shadow-2xl">
                  {matchedUser.name.charAt(0)}
                </div>
                <div className="absolute bottom-1 right-1 w-7 h-7 bg-green-500 border-4 border-slate-900 rounded-full animate-pulse"></div>
              </div>
              <h2 className="text-4xl font-black text-white mb-2 italic tracking-tighter uppercase">It's a Match!</h2>
              <p className="text-slate-300 mb-10 text-xl font-medium">
                Meet <span className="text-indigo-400 font-bold">{matchedUser.name}</span>
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => navigate('/video')} className="bg-green-600 px-8 py-3 rounded-xl font-bold">Join Call</Button>
                <Button onClick={() => setMatchedUser(null)} className="bg-slate-800 px-8 py-3 rounded-xl font-bold">Skip</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;