import { motion } from 'framer-motion';

export default function SendingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <motion.div
        animate={{ y: [-8, 8, -8], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="text-5xl mb-4"
      >
        ✉️
      </motion.div>
      <p className="text-warm-muted text-sm mb-4">信件正在寄送中...</p>
      <div className="flex gap-2">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-warm-peach"
            animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}
