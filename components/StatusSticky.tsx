import React from 'react';
import { ScheduleBlock } from '../types';

interface StatusStickyProps {
  currentBlock: ScheduleBlock | null;
  progress: number;
  timeLeft: number; // in minutes
}

const StatusSticky: React.FC<StatusStickyProps> = ({ currentBlock, progress, timeLeft }) => {
  return (
    <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-xl sticky top-4 z-20 backdrop-blur-md bg-opacity-95 border border-slate-700 transition-all duration-300">
      <div className="flex justify-between items-end mb-4">
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Activity</div>
          <div className="text-2xl font-bold text-blue-300 mt-1 line-clamp-1">
            {currentBlock ? currentBlock.title : "Free Time / Sleeping"}
          </div>
        </div>
      </div>
      
      {currentBlock && (
        <div className="animate-fade-in">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-1">
            <span>Progress</span>
            <span className="tabular-nums">{Math.max(0, timeLeft)}m left</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-blue-500 transition-all duration-1000 ease-linear shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusSticky;