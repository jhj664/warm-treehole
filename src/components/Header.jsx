import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

function getTimeBasedHeaderTheme() {
  const hour = new Date().getHours();
  
  if (hour >= 6 && hour < 20) {
    return {
      buttonBg: 'bg-white/50',
      buttonBorder: 'border-white/60',
      buttonText: 'text-warm-text',
      buttonHover: 'hover:bg-white/70',
    };
  } else {
    return {
      buttonBg: 'bg-slate-700/60',
      buttonBorder: 'border-slate-500/50',
      buttonText: 'text-slate-200',
      buttonHover: 'hover:bg-slate-600/60',
    };
  }
}

export default function Header({ onOpenDrawer, entryCount }) {
  const [headerTheme, setHeaderTheme] = useState(getTimeBasedHeaderTheme);

  useEffect(() => {
    const checkTime = () => setHeaderTheme(getTimeBasedHeaderTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 max-w-[720px] mx-auto">
      <h1 className="font-serif text-xl text-warm-tea font-semibold tracking-wide">
        🌸 小暖树洞
      </h1>
      <button
        onClick={onOpenDrawer}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-sm border text-sm ${headerTheme.buttonBg} ${headerTheme.buttonBorder} ${headerTheme.buttonText} ${headerTheme.buttonHover} transition-all`}
      >
        <BookOpen size={16} />
        <span>记忆簿</span>
        {entryCount > 0 && (
          <span className="text-xs bg-warm-peach text-white rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
            {entryCount}
          </span>
        )}
      </button>
    </header>
  );
}
