import React from 'react';

interface HeaderProps {
  currentDate: Date;
}

const Header: React.FC<HeaderProps> = ({ currentDate }) => {
  const dateStr = currentDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const timeStr = currentDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold text-gray-800">Daily Plan</h1>
        <p className="text-gray-500 font-medium mt-1">{dateStr}</p>
      </div>
      <div className="mt-4 md:mt-0 text-right lg:hidden">
        <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Current Time</div>
        <div className="text-3xl font-bold tabular-nums text-blue-600">{timeStr}</div>
      </div>
    </header>
  );
};

export default Header;