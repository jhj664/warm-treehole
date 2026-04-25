import { motion } from 'framer-motion';
import TypeWriter from './TypeWriter';

export default function LetterResponse({ text, isStreaming, theme }) {
  if (!text) return null;

  const formatted = text.split('\n').filter(Boolean);
  
  const cardBg = theme?.cardBg || 'bg-white/40';
  const cardBorder = theme?.cardBorder || 'border-white/60';
  const textColor = theme?.text || 'text-warm-text';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.1 }}
      className={`${cardBg} backdrop-blur-md rounded-3xl border ${cardBorder} shadow-md p-6 mt-6`}
    >
      <div className="text-xs text-warm-tea font-medium mb-3 tracking-wide">💌 小暖的回信</div>
      <div className={`font-serif text-sm leading-[1.9] ${textColor}`}>
        {formatted.map((paragraph, i) => (
          <p key={i} className={i > 0 ? 'mt-3' : ''}>
            {isStreaming && i === formatted.length - 1 ? (
              <TypeWriter text={paragraph} />
            ) : (
              paragraph
            )}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
