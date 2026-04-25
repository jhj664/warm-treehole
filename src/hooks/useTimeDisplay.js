import { useState, useEffect } from 'react';

const TIME_CONFIG = {
  dawn: { start: 5, end: 8, greeting: '早安', icon: '🌅', textColor: 'text-amber-500' },
  morning: { start: 8, end: 12, greeting: '上午好', icon: '☀️', textColor: 'text-warm-text' },
  noon: { start: 12, end: 14, greeting: '午安', icon: '🌞', textColor: 'text-orange-500' },
  afternoon: { start: 14, end: 18, greeting: '下午好', icon: '🌤️', textColor: 'text-warm-text' },
  evening: { start: 18, end: 20, greeting: '傍晚好', icon: '🌆', textColor: 'text-rose-400' },
  night: { start: 20, end: 24, greeting: '晚上好', icon: '🌙', textColor: 'text-indigo-300' },
  lateNight: { start: 0, end: 5, greeting: '夜深了', icon: '🌙', textColor: 'text-slate-400' },
};

function getTimeConfig(hour) {
  if (hour >= 5 && hour < 8) return TIME_CONFIG.dawn;
  if (hour >= 8 && hour < 12) return TIME_CONFIG.morning;
  if (hour >= 12 && hour < 14) return TIME_CONFIG.noon;
  if (hour >= 14 && hour < 18) return TIME_CONFIG.afternoon;
  if (hour >= 18 && hour < 20) return TIME_CONFIG.evening;
  if (hour >= 20 || hour < 24) return TIME_CONFIG.night;
  return TIME_CONFIG.lateNight;
}

export default function useTimeDisplay() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const hour = time.getHours();
  const timeConfig = getTimeConfig(hour);
  
  const formatTime = (date) => {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('zh-CN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      weekday: 'long' 
    });
  };

  const isDarkMode = hour >= 20 || hour < 6;
  const textColor = isDarkMode ? 'text-slate-200' : timeConfig.textColor;

  return {
    time: formatTime(time),
    date: formatDate(time),
    greeting: timeConfig.greeting,
    icon: timeConfig.icon,
    textColor,
    hour,
    isDarkMode,
  };
}
