import React from 'react';
import { ShieldCheck, Gamepad2, PhoneOff, ListChecks, Coins, Check, Clock, Apple, Croissant, Utensils } from 'lucide-react';

interface SidebarProps {
  currentDate: Date;
  wentToSchool: boolean;
  onWentToSchoolChange: (attended: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentDate, wentToSchool, onWentToSchoolChange }) => {
  const timeStr = currentDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <aside className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-6 h-fit">
      
      {/* Live Clock Header */}
      <div className="flex items-center justify-between mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-5 h-5 text-blue-600" />
          <span className="font-bold text-sm uppercase tracking-wide">Current Time</span>
        </div>
        <div className="text-3xl font-bold text-blue-600 tabular-nums">
          {timeStr}
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <ShieldCheck className="w-6 h-6 text-blue-600" />
        Expectations
      </h2>
      
      <div className="space-y-6">
        {/* Interactive Gaming Rules */}
        <div className={`p-4 rounded-xl border transition-colors duration-300 ${wentToSchool ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-gray-200'}`}>
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Gamepad2 className={`w-5 h-5 ${wentToSchool ? 'text-green-600' : 'text-gray-500'}`} /> 
            Gaming Allowance
          </h3>
          
          <div className="flex items-center gap-3 mb-4 bg-white/60 p-2 rounded-lg">
            <input 
              type="checkbox" 
              id="school-toggle"
              checked={wentToSchool}
              onChange={(e) => onWentToSchoolChange(e.target.checked)}
              className="w-5 h-5 text-green-600 rounded focus:ring-green-500 border-gray-300 cursor-pointer"
            />
            <label htmlFor="school-toggle" className="text-sm font-medium text-gray-700 cursor-pointer select-none">
              I went to school today
            </label>
          </div>

          <div className="text-sm space-y-2">
            <div className={`flex justify-between items-center p-2 rounded transition-all ${wentToSchool ? 'bg-green-100/50 text-green-900 font-bold shadow-sm' : 'text-gray-400'}`}>
              <span>School Bonus:</span>
              <span className="tabular-nums">16:30 Start (+30m)</span>
            </div>
            <div className={`flex justify-between items-center p-2 rounded transition-all ${!wentToSchool ? 'bg-gray-200 text-gray-800 font-bold shadow-sm' : 'text-gray-500'}`}>
              <span>Standard Day:</span>
              <span className="tabular-nums">17:00 Start</span>
            </div>
          </div>
        </div>

        {/* Device Free - Rose (Soft Red) */}
        <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
          <h3 className="font-bold text-rose-800 mb-3 flex items-center gap-2">
            <PhoneOff className="w-5 h-5" /> No Devices
          </h3>
          <div className="text-center bg-white/80 p-3 rounded shadow-sm text-rose-700 font-bold text-lg tabular-nums">
            18:30 - 19:30
          </div>
          <p className="text-xs text-rose-600 text-center mt-2 font-medium">No Internet. No Screens.</p>
        </div>

        {/* Snack Rules */}
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
          <h3 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
            <Utensils className="w-5 h-5" /> Snack Rules
          </h3>
          <div className="space-y-2 text-sm text-orange-900">
            <div className="flex items-center justify-between bg-white/60 p-2 rounded shadow-sm">
              <span className="flex items-center gap-2 font-medium"><Apple className="w-4 h-4 text-green-600"/> Fruit & Veg</span>
              <span className="font-bold text-green-700 text-xs uppercase bg-green-100 px-2 py-1 rounded">Always Free</span>
            </div>
            <div className="flex items-center justify-between bg-white/60 p-2 rounded shadow-sm">
              <span className="flex items-center gap-2 font-medium"><Croissant className="w-4 h-4 text-amber-600"/> Sugary Treats</span>
              <span className="font-bold text-orange-700 text-xs uppercase bg-orange-100 px-2 py-1 rounded">Earned by Exercise</span>
            </div>
          </div>
        </div>

        {/* Routine Checklist */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
            <ListChecks className="w-5 h-5" /> Daily Musts
          </h3>
          <ul className="space-y-3 text-sm text-blue-900">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-blue-500" />
              Make Bed (Morning)
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-blue-500" />
              <span className="tabular-nums">Teeth: 20:45 (AM & PM)</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-blue-500" />
              Shower (3x / Week)
            </li>
          </ul>
        </div>
        
        {/* Earning Time */}
        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
          <h3 className="font-bold text-yellow-800 mb-1 flex items-center gap-2">
            <Coins className="w-5 h-5" /> Earning Time
          </h3>
          <p className="text-sm text-yellow-700 tabular-nums">19:30 - 20:30<br/><span className="text-xs opacity-75 font-medium font-sans">(Discuss w/ Lisa & Ben)</span></p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;