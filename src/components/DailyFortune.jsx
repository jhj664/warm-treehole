import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FORTUNES = [
  { keyword: '放空', message: '给自己一个放空的机会' },
  { keyword: '拥抱', message: '你值得被爱' },
  { keyword: '美食', message: '去吃一顿好的吧' },
  { keyword: '原谅', message: '原谅自己，你已经尽力了' },
  { keyword: '散步', message: '出门走走吧' },
  { keyword: '睡眠', message: '好好休息一下' },
  { keyword: '倾听', message: '倾听内心的声音' },
  { keyword: '感恩', message: '感谢今天的自己' },
];

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

function getTodayKey() {
  return new Date().toDateString();
}

export default function DailyFortune() {
  const [isDarkMode, setIsDarkMode] = useState(getTimeBasedTheme());
  const [isFlipped, setIsFlipped] = useState(false);
  const [todayKey] = useState(getTodayKey());
  
  const fortune = useMemo(() => {
    const saved = localStorage.getItem('warm-treehole-fortune-date');
    const savedFortune = localStorage.getItem('warm-treehole-fortune');
    
    if (saved === todayKey && savedFortune) {
      setIsFlipped(true);
      return JSON.parse(savedFortune);
    }
    
    const seed = todayKey.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const index = seed % FORTUNES.length;
    return FORTUNES[index];
  }, [todayKey]);
  
  useEffect(() => {
    const checkTime = () => setIsDarkMode(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleDraw = () => {
    if (!isFlipped) {
      const seed = Date.now();
      const index = seed % FORTUNES.length;
      const newFortune = FORTUNES[index];
      
      localStorage.setItem('warm-treehole-fortune-date', todayKey);
      localStorage.setItem('warm-treehole-fortune', JSON.stringify(newFortune));
      
      setIsFlipped(true);
    }
  };

  const handleReset = () => {
    localStorage.removeItem('warm-treehole-fortune-date');
    localStorage.removeItem('warm-treehole-fortune');
    setIsFlipped(false);
  };

  return (
    <div className="w-full h-40 perspective-1000">
      <motion.div
        className={`w-full h-full rounded-xl cursor-pointer relative preserve-3d ${
          isDarkMode ? 'bg-slate-800/40 border border-slate-700/30' : 'bg-white/20 border border-white/20'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
        onClick={isFlipped ? handleReset : handleDraw}
      >
        <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center rounded-xl p-4">
          <div className="text-3xl mb-2">🎴</div>
          <p className={`text-sm text-center ${isDarkMode ? 'text-slate-400' : 'text-warm-muted'}`}>
            点击抽取今日治愈签
          </p>
          <p className={`text-xs mt-2 ${isDarkMode ? 'text-slate-600' : 'text-warm-muted/60'}`}>
            每天一次
          </p>
        </div>
        
        <div 
          className="absolute inset-0 backface-hidden flex flex-col items-center justify-center rounded-xl p-4"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`text-center ${isDarkMode ? 'text-slate-200' : 'text-warm-text'}`}
          >
            <p className="text-2xl font-medium mb-2">{fortune.keyword}</p>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-warm-muted'}`}>
              {fortune.message}
            </p>
          </motion.div>
          <p className={`text-xs mt-3 ${isDarkMode ? 'text-slate-600' : 'text-warm-muted/60'}`}>
            点击重置
          </p>
        </div>
      </motion.div>
    </div>
  );
}
