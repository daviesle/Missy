
import React, { useState, useEffect } from 'react';
import { Message } from '../types';

interface TypewriterProps {
  messages: Message[];
  onComplete?: () => void;
}

const Typewriter: React.FC<TypewriterProps> = ({ messages, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const message = messages[currentIdx].text;
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setDisplayText(message.substring(0, displayText.length + 1));
        setSpeed(80 + Math.random() * 50);

        if (displayText.length === message.length) {
          // Pause at end
          setSpeed(3000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setDisplayText(message.substring(0, displayText.length - 1));
        setSpeed(40);

        if (displayText.length === 0) {
          setIsDeleting(false);
          if (currentIdx < messages.length - 1) {
            setCurrentIdx(prev => prev + 1);
            setSpeed(500);
          } else {
            // All messages finished
            if (onComplete) onComplete();
          }
        }
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentIdx, messages, speed, onComplete]);

  return (
    <div className="min-h-[120px] flex items-center justify-center px-4">
      <h2 className="text-2xl md:text-4xl font-cursive text-rose-600 text-center leading-relaxed">
        {displayText}
        <span className="inline-block w-1 h-8 bg-rose-400 ml-1 animate-pulse"></span>
      </h2>
    </div>
  );
};

export default Typewriter;
