import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MOOD_COLORS = {
  '☀️': { bg: '#FFD700', glow: '#FFA500', name: '开心' },
  '☁️': { bg: '#87CEEB', glow: '#4A90D9', name: '平静' },
  '🌧️': { bg: '#4A90D9', glow: '#2E5A88', name: '难过' },
  '🌩️': { bg: '#9B59B6', glow: '#6C3483', name: '焦虑' },
};

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

export default function MoodBottle({ currentEmoji }) {
  const [isDarkMode, setIsDarkMode] = useState(getTimeBasedTheme());
  const mood = MOOD_COLORS[currentEmoji] || MOOD_COLORS['☀️'];
  
  useEffect(() => {
    const checkTime = () => setIsDarkMode(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex flex-col items-center justify-center p-6 rounded-2xl backdrop-blur-md transition-all ${
      isDarkMode 
        ? 'bg-slate-800/40 border border-slate-600/30' 
        : 'bg-white/20 border border-white/30'
    }`}>
      <motion.div 
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div 
          className="w-24 h-32 rounded-b-3xl rounded-t-full relative overflow-hidden"
          style={{
            background: `linear-gradient(to bottom, ${mood.glow}40, ${mood.bg}30)`,
            boxShadow: `0 0 30px ${mood.glow}60, inset 0 0 20px ${mood.bg}40`,
          }}
        >
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: mood.glow }}
                initial={{ 
                  x: Math.random() * 80 + 10,
                  y: 100 + Math.random() * 20,
                  opacity: 0 
                }}
                animate={{ 
                  y: [null, Math.random() * 30],
                  opacity: [0, 0.8, 0]
                }}
                transition={{ 
                  duration: 2 + Math.random() * 2, 
                  repeat: Infinity, 
                  delay: Math.random() * 2 
                }}
              />
            ))}
          </div>
          
          <div 
            className="absolute bottom-0 left-0 right-0 h-8"
            style={{
              background: `linear-gradient(to top, ${mood.bg}60, transparent)`,
            }}
          />
        </div>
        
        <motion.div 
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 rounded-full"
          style={{
            backgroundColor: mood.glow,
            filter: 'blur(8px)',
            opacity: 0.5
          }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      
      <motion.p 
        className={`mt-4 text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-warm-text'}`}
        key={currentEmoji || 'default'}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {mood.name}的情绪
      </motion.p>
      
      <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-500' : 'text-warm-muted'}`}>
        选择情绪改变瓶中颜色
      </p>
    </div>
  );
}
