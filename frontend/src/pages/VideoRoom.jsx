import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';

const VideoRoom = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { matchName } = location.state || { matchName: "Teammate" };

  const handleEndCall = () => {
    if (window.confirm("Are you sure you want to end the break?")) {
      navigate('/home');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto h-[70vh] flex flex-col bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* Call Header */}
      <div className="p-4 bg-slate-800/50 flex justify-between items-center px-8 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-white font-medium">In call with <span className="text-indigo-400">{matchName}</span></p>
        </div>
        <Button variant="danger" onClick={handleEndCall} className="py-2 px-4 text-xs">
          End Break
        </Button>
      </div>

      {/* Video Placeholder (Actual Jitsi/WebRTC integration goes here) */}
      <div className="flex-grow bg-black relative flex items-center justify-center group">
         <div className="text-center">
            <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto flex items-center justify-center text-3xl font-bold text-white mb-4">
              {matchName.charAt(0)}
            </div>
            <p className="text-slate-400">Connecting to secure video stream...</p>
         </div>
         
         {/* Simple Controls Overlay */}
         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-4 bg-slate-800 rounded-full hover:bg-slate-700 text-white">🎤</button>
            <button className="p-4 bg-slate-800 rounded-full hover:bg-slate-700 text-white">📹</button>
         </div>
      </div>
    </div>
  );
};

export default VideoRoom;