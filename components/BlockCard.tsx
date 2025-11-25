import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ScheduleBlock } from '../types';

interface BlockCardProps {
  block: ScheduleBlock;
  isActive: boolean;
  isCompleted: boolean;
  isPast: boolean;
  onComplete: (id: string) => void;
}

const BlockCard: React.FC<BlockCardProps> = ({ block, isActive, isCompleted, isPast, onComplete }) => {
  const formatTime = (t: [number, number]) => `${t[0]}:${t[1].toString().padStart(2, '0')}`;

  // Dynamic Styles
  const baseClasses = "block-card p-5 rounded-xl shadow-sm border relative overflow-hidden transition-all duration-500";
  
  let stateClasses = "bg-white border-gray-100";
  if (isActive) {
    stateClasses = "border-blue-500 border-l-4 transform scale-[1.02] shadow-xl z-10 ring-1 ring-blue-100";
  } else if (isCompleted) {
    stateClasses = "bg-gray-50 border-gray-200 border-l-4 border-l-green-500 opacity-70 grayscale-[0.5]";
  } else if (isPast && !isCompleted && block.type === 'academic') {
    // Missed academic task - Changed from Red to Orange
    stateClasses = "bg-orange-50 border-orange-200 border-l-4 border-l-orange-400"; 
  } else if (isPast) {
    stateClasses = "bg-gray-50 opacity-60";
  }

  // Type-specific left borders if not active/completed override
  let typeClasses = "";
  if (!isActive && !isCompleted && !isPast) {
      switch(block.type) {
          case 'travel': typeClasses = "border-l-4 border-l-violet-500 bg-violet-50"; break;
          case 'reward': typeClasses = "border-l-4 border-l-amber-500 bg-amber-50"; break;
          case 'device-free': typeClasses = "border-l-4 border-l-rose-400 bg-rose-50"; break; // Changed from Red to Rose
          default: typeClasses = "bg-white";
      }
  }

  return (
    <div 
        id={block.id}
        className={`${baseClasses} ${stateClasses} ${typeClasses}`}
    >
      <div className="flex justify-between items-start mb-2 relative z-10">
        <div className="flex items-center gap-3">
          <div className="text-3xl select-none">{block.icon}</div>
          <div>
            <h3 className={`font-bold text-lg ${isPast && !isCompleted && block.type === 'academic' ? 'text-orange-900' : 'text-gray-800'}`}>
                {block.title}
            </h3>
            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full uppercase tracking-wide">
              {formatTime(block.start)} - {formatTime(block.end)}
            </span>
          </div>
        </div>
        
        {isCompleted && (
          <div className="text-green-500 animate-in zoom-in duration-300">
            <CheckCircle2 className="w-8 h-8" />
          </div>
        )}
      </div>

      {/* HTML Content (Safe Description) */}
      {block.html && (
        <div 
          className="text-gray-600 text-sm mt-3 pl-12 prose prose-sm max-w-none prose-a:text-blue-600 prose-ul:list-disc"
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      )}

      {/* Action Button */}
      {isActive && block.type === 'academic' && !isCompleted && (
        <div className="mt-4 pl-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <button 
            onClick={() => onComplete(block.id)}
            className="w-full py-3 bg-white border-2 border-green-100 text-green-600 font-bold rounded-xl hover:bg-green-50 hover:border-green-300 active:scale-95 transition-all flex justify-center items-center gap-2 shadow-sm"
            >
            <span>Mark Complete</span>
            </button>
        </div>
      )}
    </div>
  );
};

export default BlockCard;