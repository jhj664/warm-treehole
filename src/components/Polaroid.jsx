import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

const POLAROID_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
];

const POLAROID_QUOTES = [
  '去吹吹风吧',
  '慢慢来，比较快',
  '今天也很棒',
  '给自己一个拥抱',
  '休息一下吧',
  '好好爱自己',
  '此刻即是最好',
  '放松一下吧',
];

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

export default function Polaroid() {
  const [isDarkMode, setIsDarkMode] = useState(getTimeBasedTheme());
  const [refreshKey, setRefreshKey] = useState(0);
  
  const { image, quote } = useMemo(() => {
    const seed = Date.now() + refreshKey;
    const imageIndex = seed % POLAROID_IMAGES.length;
    const quoteIndex = (seed * 2) % POLAROID_QUOTES.length;
    return {
      image: POLAROID_IMAGES[imageIndex],
      quote: POLAROID_QUOTES[quoteIndex],
    };
  }, [refreshKey]);
  
  useEffect(() => {
    const checkTime = () => setIsDarkMode(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <motion.div
      className={`w-full p-3 rounded-xl backdrop-blur-lg transition-all cursor-pointer ${
        isDarkMode 
          ? 'bg-slate-800/40 border border-slate-700/30 shadow-xl' 
          : 'bg-white/20 border border-white/20 shadow-lg'
      }`}
      style={{ transform: 'rotate(-2deg)' }}
      whileHover={{ rotate: 0, scale: 1.02, zIndex: 10 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleRefresh}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className={`relative rounded-lg overflow-hidden ${
        isDarkMode ? 'bg-slate-900/50' : 'bg-gray-100'
      }`}>
        <motion.img 
          key={image}
          src={image} 
          alt="治愈风景"
          className="w-full h-28 object-cover"
          loading="lazy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        <div className={`absolute inset-0 ${
          isDarkMode ? 'bg-slate-900/20' : 'bg-white/10'
        }`} />
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-[10px] ${
          isDarkMode ? 'bg-slate-700/80 text-slate-300' : 'bg-white/80 text-warm-muted'
        }`}>
          点击刷新
        </div>
      </div>
      
      <motion.p 
        className={`text-center mt-3 text-sm font-handwriting ${
          isDarkMode ? 'text-slate-300' : 'text-warm-text'
        }`}
        key={quote}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {quote}
      </motion.p>
      
      <p className={`text-[10px] text-center mt-1 ${
        isDarkMode ? 'text-slate-600' : 'text-warm-muted/60'
      }`}>
        {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}
      </p>
    </motion.div>
  );
}
