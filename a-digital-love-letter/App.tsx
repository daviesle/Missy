
import React, { useState, useRef, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Typewriter from './components/Typewriter';
import Counter from './components/Counter';
import { ROMANTIC_MESSAGES, MUSIC_URL } from './constants';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startExperience = () => {
    setIsStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio playback failed:", e));
    }
  };

  useEffect(() => {
    // Basic setup for audio
    audioRef.current = new Audio(MUSIC_URL);
    audioRef.current.loop = true;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-[#fffafb]">
      {/* Background Animation */}
      <FloatingHearts />

      {/* Landing Screen */}
      {!isStarted ? (
        <div 
          onClick={startExperience}
          className="z-10 cursor-pointer flex flex-col items-center space-y-6 transition-all duration-1000 hover:scale-105"
        >
          <div className="relative">
             <div className="absolute -inset-4 bg-rose-100 rounded-full blur-xl opacity-50 animate-pulse-slow"></div>
             <div className="relative text-7xl md:text-9xl filter drop-shadow-lg">💗</div>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <h1 className="text-xl md:text-2xl text-rose-400 font-light tracking-widest uppercase animate-pulse-slow">
              Click to Begin
            </h1>
            <p className="text-rose-300 italic text-sm">A surprise just for you</p>
          </div>
        </div>
      ) : (
        /* The Reveal Content */
        <div className="z-10 w-full max-w-2xl mx-auto flex flex-col items-center transition-opacity duration-1000 ease-in">
          {/* Messages Section */}
          <div className="w-full flex flex-col items-center">
            <Typewriter 
              messages={ROMANTIC_MESSAGES} 
              onComplete={() => setIsFinished(true)}
            />
          </div>

          {/* Conditional Final Emotional Touches */}
          <div className={`mt-12 transition-all duration-1000 ${isFinished ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Counter />
            
            <div className="mt-16 flex flex-col items-center space-y-4">
               <div className="w-16 h-[1px] bg-rose-200"></div>
               <p className="text-rose-300 text-sm italic font-light">Forever & Always</p>
            </div>
          </div>

          {/* Background Decorative Frame */}
          <div className="fixed inset-4 border border-rose-100 rounded-3xl pointer-events-none z-[-1] opacity-40"></div>
        </div>
      )}

      {/* Simple Footer Note */}
      <footer className="absolute bottom-6 text-rose-200 text-xs font-light tracking-widest uppercase pointer-events-none">
        Crafted with Love
      </footer>
    </main>
  );
};

export default App;
