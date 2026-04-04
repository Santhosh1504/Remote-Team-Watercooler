import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';

const VideoRoom = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { matchName } = location.state || { matchName: "Teammate" };

  // States for UI Controls
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [timer, setTimer] = useState(0);
  const videoRef = useRef(null);

  // 1. Meeting Timer Logic (5-minute break countdown)
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // 2. Local Camera Preview (Privacy Tip: Always show user their own cam)
  useEffect(() => {
    if (isCamOn) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch((err) => console.error("Camera access denied:", err));
    } else {
      if (videoRef.current?.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    }
  }, [isCamOn]);

  const handleEndCall = () => {
    if (window.confirm("End your coffee break?")) {
      navigate('/home');
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto min-h-[85vh] flex flex-col bg-slate-950 rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl animate-in fade-in zoom-in duration-500">
      
      {/* Top Navigation / Status Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6 flex justify-between items-center bg-gradient-to-b from-slate-950/80 to-transparent">
        <div className="flex items-center space-x-4 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/5">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
          <p className="text-white font-bold tracking-tight uppercase text-xs">
            Live Match: <span className="text-indigo-400">{matchName}</span>
          </p>
          <span className="text-slate-500">|</span>
          <p className="text-slate-300 font-mono text-sm">{formatTime(timer)}</p>
        </div>

        <Button onClick={handleEndCall} className="bg-red-500/10 hover:bg-red-500 text-red-500 border border-red-500/20 py-2 px-6 rounded-xl font-bold transition-all">
          Leave Room
        </Button>
      </div>

      {/* Main Video Area */}
      <div className="flex-grow flex flex-col md:flex-row bg-slate-900 gap-2 p-2">
        
        {/* Remote Teammate (Big Screen) */}
        <div className="flex-grow bg-slate-800 rounded-3xl relative flex items-center justify-center overflow-hidden border border-white/5">
          <div className="text-center z-10">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mx-auto flex items-center justify-center text-4xl font-black text-white mb-4 shadow-2xl">
              {matchName.charAt(0)}
            </div>
            <p className="text-slate-400 font-medium animate-pulse">Waiting for {matchName} to join...</p>
          </div>
          {/* Overlay for Name */}
          <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-md px-4 py-1 rounded-lg text-white text-sm font-bold">
            {matchName}
          </div>
        </div>

        {/* Local Preview (Picture-in-Picture) */}
        <div className="w-full md:w-72 h-48 md:h-52 bg-black rounded-3xl relative overflow-hidden border-2 border-indigo-500/30 shadow-2xl">
          {isCamOn ? (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover mirror" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-800">
              <span className="text-slate-500 text-sm font-bold">Camera Off</span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 bg-indigo-600 px-2 py-0.5 rounded text-[10px] text-white font-bold uppercase">
            You (Preview)
          </div>
        </div>
      </div>

      {/* Modern Floating Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-6 bg-slate-900/60 backdrop-blur-2xl px-8 py-4 rounded-[2rem] border border-white/10 shadow-3xl">
        
        {/* Mic Toggle */}
        <button 
          onClick={() => setIsMicOn(!isMicOn)}
          className={`p-4 rounded-2xl transition-all ${isMicOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500 text-white'}`}
        >
          {isMicOn ? '🎤' : '🔇'}
        </button>

        {/* Camera Toggle */}
        <button 
          onClick={() => setIsCamOn(!isCamOn)}
          className={`p-4 rounded-2xl transition-all ${isCamOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500 text-white'}`}
        >
          {isCamOn ? '📹' : '🚫'}
        </button>

        <span className="h-8 w-[1px] bg-white/10"></span>

        {/* Share Screen Placeholder */}
        <button className="p-4 bg-slate-800 rounded-2xl hover:bg-indigo-600 text-white transition-colors" title="Share Screen">
          📤
        </button>

        {/* Chat Toggle Placeholder */}
        <button className="p-4 bg-slate-800 rounded-2xl hover:bg-indigo-600 text-white transition-colors" title="Open Chat">
          💬
        </button>
      </div>

      {/* Decorative Background Glow */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>
    </div>
  );
};

export default VideoRoom;