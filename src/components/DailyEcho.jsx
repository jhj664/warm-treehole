import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

const WHISPERS = [
  '今天也很好，你已经很努力了',
  '每一份心情都值得被倾听',
  '此刻的你，已经很勇敢',
  '记得给自己一个微笑',
  '无论今天发生了什么，你都值得被爱',
  '休息一下也没关系，你已经很棒了',
  '今天也要好好照顾自己呀',
  '你的情绪很重要，请好好接纳它',
];

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

export default function DailyEcho({ entries }) {
  const [isDarkMode, setIsDarkMode] = useState(getTimeBasedTheme());
  
  const echo = useMemo(() => {
    const today = new Date();
    const todayMonth = today.getMonth();
    const todayDate = today.getDate();
    
    const sameDayEntries = entries?.filter(e => {
      const entryDate = new Date(e.date);
      return entryDate.getMonth() === todayMonth && 
             entryDate.getDate() === todayDate &&
             entryDate.getFullYear() < today.getFullYear();
    }) || [];
    
    if (sameDayEntries.length > 0) {
      const random = sameDayEntries[Math.floor(Math.random() * sameDayEntries.length)];
      const date = new Date(random.date);
      const dateStr = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
      return { 
        type: 'memory', 
        text: random.content.slice(0, 60) + (random.content.length > 60 ? '...' : ''),
        date: dateStr,
        emoji: random.emoji,
      };
    }
    
    const randomWhisper = WHISPERS[Math.floor(Math.random() * WHISPERS.length)];
    return { type: 'whisper', text: randomWhisper };
  }, [entries]);
  
  useEffect(() => {
    const checkTime = () => setIsDarkMode(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className={`w-full p-4 rounded-2xl backdrop-blur-md transition-all ${
        isDarkMode 
          ? 'bg-slate-800/30 border border-slate-600/20' 
          : 'bg-white/15 border border-white/20'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {echo.type === 'memory' ? (
        <div className="flex items-start gap-3">
          <span className="text-2xl">{echo.emoji}</span>
          <div className="flex-1 min-w-0">
            <p className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-warm-muted/70'}`}>
              往年今天的你：
            </p>
            <p className={`text-sm mt-1 ${isDarkMode ? 'text-slate-300' : 'text-warm-text/80'} leading-relaxed`}>
              "{echo.text}"
            </p>
            <p className={`text-xs mt-1.5 ${isDarkMode ? 'text-slate-600' : 'text-warm-muted/50'}`}>
              {echo.date}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2 py-2">
          <span className="text-lg">💭</span>
          <p className={`text-sm italic ${isDarkMode ? 'text-slate-400' : 'text-warm-text/60'}`}>
            {echo.text}
          </p>
          <span className="text-lg">💭</span>
        </div>
      )}
    </motion.div>
  );
}
