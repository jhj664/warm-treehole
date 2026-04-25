import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function getTimeBasedColors() {
  const hour = new Date().getHours();
  
  if (hour >= 6 && hour < 17) {
    return {
      name: 'day',
      gradient: ['#FFF5F0', '#FFEFE8', '#FFF0E8'],
      orbs: [
        { color: '#F8AD9D', opacity: 0.25 },
        { color: '#FCD5CE', opacity: 0.2 },
        { color: '#A3B18A', opacity: 0.15 },
      ],
    };
  } else if (hour >= 17 && hour < 20) {
    return {
      name: 'evening',
      gradient: ['#FFE4E1', '#FFECD2', '#FFCBA4'],
      orbs: [
        { color: '#FF9A8B', opacity: 0.35 },
        { color: '#FFB88C', opacity: 0.3 },
        { color: '#DE8F8F', opacity: 0.25 },
      ],
    };
  } else {
    return {
      name: 'night',
      gradient: ['#2D1B3D', '#1A1A2E', '#16213E'],
      orbs: [
        { color: '#F8AD9D', opacity: 0.45 },
        { color: '#FFD93D', opacity: 0.3 },
        { color: '#6B5B95', opacity: 0.4 },
      ],
    };
  }
}

export default function WarmBackground() {
  const [timeConfig, setTimeConfig] = useState(getTimeBasedColors);

  useEffect(() => {
    const checkTime = () => setTimeConfig(getTimeBasedColors());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const { orbs, gradient } = timeConfig;

  return (
    <div 
      className="fixed inset-0 -z-10 overflow-hidden transition-all duration-[2000ms]"
      style={{ 
        background: `linear-gradient(to bottom right, ${gradient[0]}, ${gradient[1]}, ${gradient[2]})`
      }}
    >
      <motion.div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full"
        style={{ 
          backgroundColor: orbs[0].color,
          opacity: orbs[0].opacity,
          filter: 'blur(80px)',
        }}
        animate={{ 
          x: [0, 50, -30, 20, 0],
          y: [0, -40, 30, -20, 0],
          scale: [1, 1.15, 0.95, 1.1, 1],
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: 'easeInOut',
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
      <motion.div
        className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full"
        style={{ 
          backgroundColor: orbs[1].color,
          opacity: orbs[1].opacity,
          filter: 'blur(100px)',
        }}
        animate={{ 
          x: [0, -40, 30, -20, 0],
          y: [0, 50, -30, 40, 0],
          scale: [1, 0.95, 1.1, 0.98, 1],
        }}
        transition={{ 
          duration: 18, 
          repeat: Infinity, 
          ease: 'easeInOut',
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full"
        style={{ 
          backgroundColor: orbs[2].color,
          opacity: orbs[2].opacity,
          filter: 'blur(60px)',
        }}
        animate={{ 
          x: [0, 30, -20, 10, 0],
          y: [0, -30, 20, -10, 0],
          scale: [1, 1.08, 0.92, 1.05, 1],
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity, 
          ease: 'easeInOut',
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
      <motion.div
        className="absolute top-10 left-1/2 w-64 h-64 rounded-full"
        style={{ 
          backgroundColor: orbs[0].color,
          opacity: orbs[0].opacity * 0.6,
          filter: 'blur(50px)',
        }}
        animate={{ 
          x: [0, -25, 15, -10, 0],
          y: [0, 20, -15, 10, 0],
          scale: [1, 0.9, 1.05, 0.95, 1],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: 'easeInOut',
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
    </div>
  );
}
