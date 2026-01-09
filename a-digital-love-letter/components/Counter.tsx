
import React from 'react';

const Counter: React.FC = () => {
  // SVG path for a smooth infinity (lemniscate) shape
  const infinityPath = "M 25 50 C 25 20, 75 20, 100 50 C 125 80, 175 80, 175 50 C 175 20, 125 20, 100 50 C 75 80, 25 80, 25 50";

  return (
    <div className="flex flex-col items-center mt-8 space-y-4 opacity-90">
      <p className="text-rose-400 font-medium tracking-widest text-xs uppercase animate-pulse">
        Days I want to spend adoring you
      </p>
      
      <div className="relative w-48 h-24 flex items-center justify-center">
        <svg 
          viewBox="0 0 200 100" 
          className="w-full h-full drop-shadow-md"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* The static infinity symbol path */}
          <path 
            d={infinityPath} 
            stroke="#fecaca" 
            strokeWidth="3" 
            strokeLinecap="round"
            className="opacity-40"
          />
          
          {/* Animated Heart following the path */}
          <g className="heart-follower">
            <text 
              fontSize="24" 
              className="select-none"
              style={{
                offsetPath: `path('${infinityPath}')`,
                animation: 'followPath 6s linear infinite'
              }}
            >
              ❤️
            </text>
          </g>
        </svg>

        {/* Center infinity symbol for emphasis */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-5xl font-light text-rose-500 font-serif mb-2">∞</span>
        </div>
      </div>

      <style>{`
        @keyframes followPath {
          from {
            offset-distance: 0%;
          }
          to {
            offset-distance: 100%;
          }
        }
        .heart-follower text {
          dominant-baseline: middle;
          text-anchor: middle;
        }
      `}</style>
    </div>
  );
};

export default Counter;
