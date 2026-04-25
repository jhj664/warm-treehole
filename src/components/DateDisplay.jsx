import { motion } from 'framer-motion';
import useTimeDisplay from '../hooks/useTimeDisplay';

export default function DateDisplay() {
  const { time, date, greeting, icon, textColor, isDarkMode } = useTimeDisplay();

  return (
    <div className="flex flex-col items-center mb-4">
      <motion.div 
        className={`text-lg font-medium ${textColor}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {icon} {greeting}
      </motion.div>
      
      <motion.div 
        className={`text-2xl font-serif mt-1 ${isDarkMode ? 'text-slate-100' : 'text-warm-text'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        {time}
      </motion.div>
      
      <time className={`text-sm mt-1 ${isDarkMode ? 'text-slate-400' : 'text-warm-muted'}`}>
        {date}
      </time>
    </div>
  );
}
