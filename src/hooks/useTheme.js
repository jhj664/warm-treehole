import { useState, useEffect } from 'react';

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  
  if (hour >= 6 && hour < 17) {
    return {
      name: 'day',
      cardBg: 'bg-white/40',
      cardBorder: 'border-white/60',
      text: 'text-warm-text',
      textSecondary: 'text-warm-muted',
      textareaBg: 'bg-white/30',
      textareaBorder: 'border-white/40',
      placeholder: 'placeholder-warm-muted/60',
    };
  } else if (hour >= 17 && hour < 20) {
    return {
      name: 'evening',
      cardBg: 'bg-white/50',
      cardBorder: 'border-white/70',
      text: 'text-warm-text',
      textSecondary: 'text-warm-muted',
      textareaBg: 'bg-white/40',
      textareaBorder: 'border-white/50',
      placeholder: 'placeholder-warm-muted/70',
    };
  } else {
    return {
      name: 'night',
      cardBg: 'bg-slate-800/60',
      cardBorder: 'border-slate-600/50',
      text: 'text-slate-100',
      textSecondary: 'text-slate-400',
      textareaBg: 'bg-slate-700/50',
      textareaBorder: 'border-slate-500/50',
      placeholder: 'placeholder-slate-500/60',
    };
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState(getTimeBasedTheme);

  useEffect(() => {
    const checkTime = () => setTheme(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return theme;
}
