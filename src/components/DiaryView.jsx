import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DiaryInput from './DiaryInput';
import SendingAnimation from './SendingAnimation';
import LetterResponse from './LetterResponse';

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  
  if (hour >= 6 && hour < 17) {
    return {
      name: 'day',
      cardBg: 'bg-white/40',
      cardBorder: 'border-white/60',
      text: 'text-warm-text',
      textSecondary: 'text-warm-muted',
    };
  } else if (hour >= 17 && hour < 20) {
    return {
      name: 'evening',
      cardBg: 'bg-white/50',
      cardBorder: 'border-white/70',
      text: 'text-warm-text',
      textSecondary: 'text-warm-muted',
    };
  } else {
    return {
      name: 'night',
      cardBg: 'bg-slate-800/60',
      cardBorder: 'border-slate-600/50',
      text: 'text-slate-100',
      textSecondary: 'text-slate-400',
    };
  }
}

export default function DiaryView({
  status,
  emoji, onEmojiChange,
  content, onContentChange,
  reply,
  onSubmit,
}) {
  const [theme, setTheme] = useState(getTimeBasedTheme);

  useEffect(() => {
    const checkTime = () => setTheme(getTimeBasedTheme());
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-[640px] mx-auto px-4 py-8">
      <AnimatePresence mode="wait">
        {status === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          >
            <DiaryInput
              emoji={emoji}
              onEmojiChange={onEmojiChange}
              content={content}
              onContentChange={onContentChange}
              onSubmit={onSubmit}
            />
          </motion.div>
        )}

        {status === 'sending' && (
          <motion.div
            key="sending"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          >
            <div className={`${theme.cardBg} backdrop-blur-md rounded-3xl border ${theme.cardBorder} shadow-md p-6`}>
              <SendingAnimation />
            </div>
          </motion.div>
        )}

        {status === 'reply' && (
          <motion.div
            key="reply"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          >
            <div className={`${theme.cardBg} backdrop-blur-md rounded-3xl border ${theme.cardBorder} shadow-md p-6`}>
              <div className={`text-xs ${theme.textSecondary} mb-1`}>{emoji} 你的日记</div>
              <p className={`text-sm ${theme.text} whitespace-pre-wrap leading-relaxed`}>{content}</p>
            </div>

            <LetterResponse text={reply} isStreaming theme={theme} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
