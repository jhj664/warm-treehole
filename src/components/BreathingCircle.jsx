import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

export default function BreathingCircle() {
  const [isDarkMode, setIsDarkMode] = useState(getTimeBasedTheme());
  const [phase, setPhase] = useState('inhale');
  
  useEffect(() => {
    const checkTime = () => setIsDarkMode(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => prev === 'inhale' ? 'exhale' : 'inhale');
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex flex-col items-center justify-center p-6 rounded-2xl backdrop-blur-md transition-all ${
      isDarkMode 
        ? 'bg-slate-800/40 border border-slate-600/30' 
        : 'bg-white/20 border border-white/30'
    }`}>
      <div className="relative w-24 h-24 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, rgba(129, 140, 248, 0.3) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(248, 173, 157, 0.4) 0%, transparent 70%)',
          }}
          animate={{ 
            scale: phase === 'inhale' ? 1.3 : 1,
            opacity: phase === 'inhale' ? 1 : 0.6,
          }}
          transition={{ 
            duration: 4, 
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
        
        <motion.div
          className="absolute inset-2 rounded-full"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, rgba(165, 180, 252, 0.5) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(252, 213, 206, 0.6) 0%, transparent 70%)',
          }}
          animate={{ 
            scale: phase === 'inhale' ? 1.2 : 1,
            opacity: phase === 'inhale' ? 0.9 : 0.5,
          }}
          transition={{ 
            duration: 4, 
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
        
        <motion.div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: isDarkMode 
              ? 'linear-gradient(135deg, #818CF8, #6366F1)'
              : 'linear-gradient(135deg, #F8AD9D, #FCD5CE)',
            boxShadow: isDarkMode 
              ? '0 0 20px rgba(129, 140, 248, 0.5)'
              : '0 0 20px rgba(248, 173, 157, 0.5)',
          }}
          animate={{ 
            scale: phase === 'inhale' ? 1.1 : 1,
          }}
          transition={{ 
            duration: 4, 
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        >
          <span className="text-white text-lg">🌸</span>
        </motion.div>
      </div>
      
      <motion.p 
        className={`mt-4 text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-warm-text'}`}
        key={phase}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {phase === 'inhale' ? '吸气...' : '呼气...'}
      </motion.p>
      
      <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-500' : 'text-warm-muted'}`}>
        放松一下再开始记录
      </p>
    </div>
  );
}
