import { useState, useEffect } from 'react';

export default function TypeWriter({ text, speed = 35, onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!text) return;
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(text.slice(0, index + 1));
        setIndex(i => i + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [text, index, speed, onComplete]);

  return (
    <span>
      {displayed}
      {index < text?.length && (
        <span className="inline-block w-[2px] h-[1em] bg-warm-peach ml-0.5 animate-pulse" />
      )}
    </span>
  );
}
