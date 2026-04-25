import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

function calculateStreak(entries) {
  if (!entries || entries.length === 0) return 0;
  
  const sorted = [...entries].sort((a, b) => b.timestamp - a.timestamp);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastEntry = new Date(sorted[0].timestamp);
  lastEntry.setHours(0, 0, 0, 0);
  
  const daysDiff = Math.floor((today - lastEntry) / (1000 * 60 * 60 * 24));
  if (daysDiff > 1) return 0;
  
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const curr = new Date(sorted[i-1].timestamp);
    const prev = new Date(sorted[i].timestamp);
    curr.setHours(0, 0, 0, 0);
    prev.setHours(0, 0, 0, 0);
    
    const diff = Math.floor((curr - prev) / (1000 * 60 * 60 * 24));
    if (diff === 1) streak++;
    else break;
  }
  
  return streak;
}

const PLANT_STAGES = [
  { days: 0, emoji: '🌱', name: '等待发芽', leaves: 0 },
  { days: 3, emoji: '🌿', name: '嫩芽', leaves: 2 },
  { days: 8, emoji: '🪴', name: '成长中', leaves: 4 },
  { days: 15, emoji: '🌸', name: '开花啦', leaves: 6 },
  { days: 30, emoji: '🌳', name: '茂盛', leaves: 8 },
];

function getPlantStage(streakDays) {
  for (let i = PLANT_STAGES.length - 1; i >= 0; i--) {
    if (streakDays >= PLANT_STAGES[i].days) {
      return PLANT_STAGES[i];
    }
  }
  return PLANT_STAGES[0];
}

export default function HealingPlant({ entries }) {
  const [isDarkMode, setIsDarkMode] = useState(getTimeBasedTheme());
  const streak = useMemo(() => calculateStreak(entries), [entries]);
  const plant = getPlantStage(streak);
  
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
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="text-5xl relative">
          {plant.leaves > 0 && (
            <motion.div 
              className="absolute -top-2 -left-2 text-2xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌿
            </motion.div>
          )}
          {plant.leaves > 2 && (
            <motion.div 
              className="absolute -top-1 -right-2 text-xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            >
              🌿
            </motion.div>
          )}
          {plant.leaves > 4 && (
            <motion.div 
              className="absolute top-2 -right-3 text-lg"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              🌸
            </motion.div>
          )}
          <motion.span
            key={plant.emoji}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {plant.emoji}
          </motion.span>
        </div>
        
        <motion.div 
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 rounded-full"
          style={{
            backgroundColor: isDarkMode ? '#475569' : '#D4A373',
            filter: 'blur(4px)',
          }}
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
      
      <motion.p 
        className={`mt-4 text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-warm-text'}`}
      >
        {plant.name}
      </motion.p>
      
      <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-500' : 'text-warm-muted'}`}>
        连续记录 {streak} 天
      </p>
      
      <div className={`mt-2 text-xs px-3 py-1 rounded-full ${
        isDarkMode ? 'bg-slate-700/50 text-slate-400' : 'bg-white/30 text-warm-muted'
      }`}>
        {streak < 3 ? '今天记录一下让它发芽吧' : 
         streak < 8 ? '每天坚持记录让它长大' :
         streak < 15 ? '太棒了！继续加油~' :
         '你已经养成一株小植物了！'}
      </div>
    </div>
  );
}
