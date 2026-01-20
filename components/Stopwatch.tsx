import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Flag, RotateCcw, X } from 'lucide-react';

interface StopwatchProps {
  isDarkMode: boolean;
  onClose: () => void;
}

const Stopwatch: React.FC<StopwatchProps> = ({ isDarkMode, onClose }) => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const timerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [laps]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps([...laps, time]);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return (
      <>
        <span className="w-[1.5ch] inline-block text-right">{minutes}</span>
        <span className="opacity-50 mx-1">:</span>
        <span className="w-[2ch] inline-block">{seconds.toString().padStart(2, '0')}</span>
        <span className="opacity-50 mx-1">.</span>
        <span className="w-[2ch] inline-block text-[0.8em] opacity-80">{centiseconds.toString().padStart(2, '0')}</span>
      </>
    );
  };

  const formatLapTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`fixed bottom-4 left-4 right-4 md:right-auto md:w-80 md:left-8 md:bottom-8 z-40 p-6 rounded-3xl shadow-2xl backdrop-blur-xl border transition-all duration-300 animate-in slide-in-from-bottom-10 fade-in duration-500 hover:shadow-3xl ring-1 ring-white/20 select-none ${
      isDarkMode 
        ? 'bg-zinc-900/40 border-zinc-700/50 text-zinc-100 shadow-zinc-950/50' 
        : 'bg-white/40 border-white/50 text-zinc-800 shadow-zinc-200/50'
    }`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6 opacity-60">
        <span className="text-xs font-bold tracking-widest uppercase flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-current opacity-30'}`} />
          Timer
        </span>
        <button 
          onClick={onClose}
          className="hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded-full transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Time Display */}
      <div className={`text-5xl font-mono font-light text-center mb-8 tracking-wider flex justify-center items-baseline ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
        {formatTime(time)}
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center px-2 mb-6">
        <button
          onClick={handleStop}
          className={`p-4 rounded-full transition-all duration-200 active:scale-95 group ${
            isDarkMode 
              ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-red-400' 
              : 'bg-white hover:bg-zinc-50 text-zinc-400 hover:text-red-500 shadow-sm border border-zinc-100'
          }`}
          title="重置"
        >
          <RotateCcw size={20} className={time === 0 ? 'opacity-50' : ''} />
        </button>

        <button
          onClick={handleStartPause}
          className={`p-5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg ${
            isRunning
              ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-amber-500/20'
              : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-indigo-500/20'
          }`}
          title={isRunning ? "暫停" : "開始"}
        >
          {isRunning ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>

        <button
          onClick={handleLap}
          disabled={!isRunning && time === 0}
          className={`p-4 rounded-full transition-all duration-200 active:scale-95 ${
            isDarkMode 
              ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-indigo-400' 
              : 'bg-white hover:bg-zinc-50 text-zinc-400 hover:text-indigo-500 shadow-sm border border-zinc-100'
          } ${(!isRunning && time === 0) ? 'opacity-50 cursor-not-allowed' : ''}`}
          title="單圈"
        >
          <Flag size={20} />
        </button>
      </div>

      {/* Laps */}
      {laps.length > 0 && (
        <div className={`mt-6 pt-4 border-t ${isDarkMode ? 'border-zinc-800' : 'border-zinc-200/50'}`}>
          <div 
            ref={scrollRef}
            className="max-h-32 overflow-y-auto pr-2 space-y-2 custom-scrollbar text-sm"
          >
            {laps.map((lap, index) => {
               const prevLap = index > 0 ? laps[index - 1] : 0;
               const duration = lap - prevLap;
               return (
                <div key={index} className="flex justify-between items-center font-mono opacity-60 hover:opacity-100 px-2 py-1 rounded transition-opacity hover:bg-black/5 dark:hover:bg-white/5">
                  <span className="w-8">#{index + 1}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs opacity-50 font-light tracking-tight">
                       +{formatLapTime(duration)}
                    </span>
                    <span className="font-medium">{formatLapTime(lap)}</span>
                  </div>
                </div>
               );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Stopwatch;
