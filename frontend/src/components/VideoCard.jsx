const VideoCard = ({ match, onReset }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 p-8 rounded-3xl shadow-2xl animate-fade-in">
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-4">
          {match.name[0]}
        </div>
        <h2 className="text-2xl font-bold text-white italic">It's a Match!</h2>
        <p className="text-slate-300 mt-2">You are connected with <span className="font-bold text-indigo-400">{match.name}</span></p>
        <p className="text-slate-500 text-sm mb-6">{match.role || 'Teammate'}</p>
        
        <div className="flex space-x-4">
          <button className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-lg font-bold transition">
            Join Call
          </button>
          <button onClick={onReset} className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg font-bold transition">
            Skip
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;