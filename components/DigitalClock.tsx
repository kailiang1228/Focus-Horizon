
import React, { useState, useEffect } from 'react';

interface DigitalClockProps {
  isDarkMode: boolean;
}

const DigitalClock: React.FC<DigitalClockProps> = ({ isDarkMode }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const locale = navigator.language;

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(locale, { 
      month: 'long', 
      day: 'numeric' 
    }).format(date);
  };

  const formatWeekday = (date: Date) => {
    return new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  };

  const dateStr = formatDate(time);
  const weekStr = formatWeekday(time);
  const timeStr = formatTime(time);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Time Display - The massive hero */}
      <div 
        style={{ fontSize: '15vw' }}
        className={`font-black tracking-tighter leading-none select-none mb-[2vh] ${
          isDarkMode ? 'text-white' : 'text-zinc-900'
        }`}
      >
        <span className="tabular-nums drop-shadow-2xl">
          {timeStr}
        </span>
      </div>

      {/* Date Display */}
      <div 
        style={{ fontSize: '3vw' }}
        className={`font-bold tracking-widest uppercase opacity-80 ${
          isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
        }`}
      >
        {dateStr} {weekStr}
      </div>
    </div>
  );
};

export default DigitalClock;
