import { motion } from 'framer-motion';

const EMOJIS = [
  { emoji: '☀️', label: '开心' },
  { emoji: '☁️', label: '平静' },
  { emoji: '🌧️', label: '难过' },
  { emoji: '🌩️', label: '焦虑' },
];

export default function EmojiPicker({ selected, onSelect }) {
  return (
    <div className="flex gap-3 my-3">
      {EMOJIS.map(({ emoji, label }) => (
        <motion.button
          key={emoji}
          type="button"
          onClick={() => onSelect(emoji)}
          className={`text-2xl p-2 rounded-xl transition-colors ${
            selected === emoji
              ? 'bg-warm-peach/20 ring-2 ring-warm-peach'
              : 'hover:bg-warm-peach/10'
          }`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          title={label}
        >
          {emoji}
        </motion.button>
      ))}
    </div>
  );
}
