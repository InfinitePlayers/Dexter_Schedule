import React from 'react';

interface StartOverlayProps {
  onStart: () => void;
}

const StartOverlay: React.FC<StartOverlayProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/95 z-50 flex flex-col justify-center items-center text-center p-4">
      <h1 className="text-white text-5xl font-bold mb-4 animate-fade-in-down">Dexter's Week</h1>
      <p className="text-blue-200 mb-8 text-xl">Loading schedule...</p>
      <button 
        onClick={onStart}
        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-105 active:scale-95 transition-all duration-300"
      >
        Let's Go 🚀
      </button>
    </div>
  );
};

export default StartOverlay;