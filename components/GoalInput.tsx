
import React, { useState, useEffect, useRef } from 'react';

interface GoalInputProps {
  goal: string;
  setGoal: (val: string) => void;
  isDarkMode: boolean;
}

const GoalInput: React.FC<GoalInputProps> = ({ goal, setGoal, isDarkMode }) => {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (goal.trim() === '') {
      setGoal('專注於此刻');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      if (goal.trim() === '') {
        setGoal('專注於此刻');
      }
    }
  };

  return (
    <div className="relative group cursor-pointer w-full text-center flex items-center justify-center" onClick={() => !isEditing && setIsEditing(true)}>
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={goal === '專注於此刻' ? '' : goal}
          onChange={(e) => setGoal(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          // style={{ fontSize: '9vw' }} // Removed in favor of responsive classes
          className={`w-4/5 text-center font-black uppercase tracking-tighter py-2 outline-none border-b-4 md:border-b-[1vw] transition-all duration-300 leading-none text-[12vw] md:text-[9vw] ${
            isDarkMode 
              ? 'bg-transparent border-yellow-500 text-white' 
              : 'bg-transparent border-zinc-900 text-zinc-900'
          }`}
          placeholder="..."
        />
      ) : (
        <div className="relative inline-block transition-transform duration-500 hover:scale-[1.02]">
          <span 
            className={`inline-block rounded-xl px-4 py-2 md:px-[4vw] md:py-[1vw] font-black uppercase tracking-tighter leading-none transition-all duration-300 text-[13vw] md:text-[10vw] ${
              isDarkMode 
                ? 'bg-yellow-500 text-zinc-950 shadow-[0_0_60px_50px_rgba(234,179,8,0.3)]' 
                : 'bg-zinc-900 text-yellow-400 shadow-[0_20px_20px_rgba(0,0,0,0.4)]'
            }`}
          >
            {goal}
          </span>
        </div>
      )}
    </div>
  );
};

export default GoalInput;
