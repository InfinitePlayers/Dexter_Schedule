import React from 'react';
import { Volume2, RotateCcw } from 'lucide-react';

interface FooterProps {
  day: number | 'auto';
  onDayChange: (val: number | 'auto') => void;
  onReset: () => void;
  onTestSound: () => void;
}

const Footer: React.FC<FooterProps> = ({ day, onDayChange, onReset, onTestSound }) => {
  return (
    <footer className="mt-12 pb-8 text-center">
      <div className="inline-flex bg-white p-2 rounded-xl shadow-lg border border-gray-100 gap-4 items-center">
        <button 
          onClick={onTestSound}
          className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-blue-600 px-3 py-1.5 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Volume2 className="w-4 h-4" /> Test Audio
        </button>
        
        <div className="h-4 w-px bg-gray-200"></div>
        
        <select 
          value={day}
          onChange={(e) => {
            const val = e.target.value === 'auto' ? 'auto' : parseInt(e.target.value);
            onDayChange(val as number | 'auto');
          }}
          className="text-sm bg-transparent border-none focus:ring-0 text-gray-600 font-medium cursor-pointer py-1"
        >
          <option value="auto">Auto-Detect Day</option>
          <option value="1">Monday</option>
          <option value="2">Tuesday</option>
          <option value="3">Wednesday</option>
          <option value="4">Thursday</option>
          <option value="5">Friday</option>
        </select>
        
        <div className="h-4 w-px bg-gray-200"></div>
        
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-rose-600 px-3 py-1.5 hover:bg-rose-50 rounded-lg transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>
    </footer>
  );
};

export default Footer;