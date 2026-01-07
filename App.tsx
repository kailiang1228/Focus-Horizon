
import React, { useState, useEffect } from 'react';
import { Sun, Moon, Maximize, Minimize, Timer } from 'lucide-react';
import GoalInput from './components/GoalInput';
import DigitalClock from './components/DigitalClock';
import Stopwatch from './components/Stopwatch';

const App: React.FC = () => {
  const [goal, setGoal] = useState<string>(() => {
    return localStorage.getItem('user-small-goal') || '專注於此刻';
  });
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showStopwatch, setShowStopwatch] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('user-small-goal', goal);
  }, [goal]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const toggleStopwatch = () => setShowStopwatch(prev => !prev);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 'f' key for fullscreen
      if (e.key.toLowerCase() === 'f') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch((err) => {
            console.error(`Error attempting to enable full-screen mode: ${err.message}`);
          });
        } else {
          document.exitFullscreen();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div 
      className={`h-screen w-screen flex flex-col items-center justify-between transition-theme selection:bg-yellow-400 selection:text-black pb-[5vh] px-[5vh] pt-[12vh] ${
        isDarkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900'
      }`}
    >
      {/* Controls Overlay */}
      <div className="fixed top-8 right-8 flex gap-4 z-50">
        <button
          onClick={toggleTheme}
          className={`p-4 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 ${
            isDarkMode ? 'bg-zinc-800 text-yellow-400 hover:bg-zinc-700' : 'bg-white shadow-lg text-zinc-600 hover:shadow-xl border border-zinc-200'
          }`}
          title="切換主題"
        >
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        <button
          onClick={toggleStopwatch}
          className={`p-4 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 ${
            isDarkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-white shadow-lg text-zinc-600 hover:shadow-xl border border-zinc-200'
          } ${showStopwatch ? (isDarkMode ? 'ring-2 ring-indigo-500 text-indigo-400' : 'ring-2 ring-indigo-400 text-indigo-500') : ''}`}
          title="計時器"
        >
          <Timer size={24} />
        </button>
        <button
          onClick={toggleFullscreen}
          className={`p-4 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 ${
            isDarkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-white shadow-lg text-zinc-600 hover:shadow-xl border border-zinc-200'
          }`}
          title="全螢幕"
        >
          {isFullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
        </button>
      </div>

      {/* 1. Goal: Top Section */}
      <section className="w-full flex justify-center items-center flex-[1.5] animate-in fade-in slide-in-from-top-8 duration-1000">
         <GoalInput goal={goal} setGoal={setGoal} isDarkMode={isDarkMode} />
      </section>

      {/* 2. Clock and Date: Center and Bottom Section */}
      <section className="w-full flex flex-col justify-center items-center flex-[2] animate-in fade-in zoom-in-95 duration-1000 delay-200 fill-mode-both mt-[10vh]">
        <DigitalClock isDarkMode={isDarkMode} />
      </section>

      {/* Branding */}
      <footer className={`text-[1vw] font-bold tracking-[0.5em] uppercase transition-opacity duration-500 opacity-20 hover:opacity-100 ${
        isDarkMode ? 'text-zinc-700' : 'text-zinc-300'
      }`}>
        Focus Horizon
      </footer>

      {showStopwatch && <Stopwatch isDarkMode={isDarkMode} onClose={() => setShowStopwatch(false)} />}
    </div>
  );
};

export default App;
