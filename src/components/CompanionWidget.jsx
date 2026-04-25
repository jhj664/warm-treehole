import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music } from 'lucide-react';
import warmMessages from '../utils/warmMessages';
import AudioMixer from './AudioMixer';

function getRandomMessage(exclude) {
  const available = warmMessages.filter(m => m !== exclude);
  return available[Math.floor(Math.random() * available.length)];
}

export default function CompanionWidget({ audioMixer }) {
  const [message, setMessage] = useState(null);
  const [lastMessage, setLastMessage] = useState('');
  const [showMixer, setShowMixer] = useState(false);

  const { playlist, toggle, setVolume, addLocalAudio, removeTrack, pauseAll, resumeAll, getPlayingState } = audioMixer;

  const handleClick = useCallback(() => {
    if (showMixer) return;
    const msg = getRandomMessage(lastMessage);
    setLastMessage(msg);
    setMessage(msg);
    setTimeout(() => setMessage(null), 4000);
  }, [lastMessage, showMixer]);

  const anyPlaying = playlist.some(t => getPlayingState(t.id));

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {showMixer && (
          <AudioMixer
            playlist={playlist}
            onToggle={toggle}
            onVolumeChange={setVolume}
            onAddAudio={addLocalAudio}
            onRemoveTrack={removeTrack}
            onPauseAll={pauseAll}
            onResumeAll={resumeAll}
            onClose={() => setShowMixer(false)}
            getPlayingState={getPlayingState}
          />
        )}

        {message && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="mb-3 bg-white/70 backdrop-blur-md rounded-2xl rounded-br-sm px-4 py-2.5 shadow-md border border-white/60 max-w-[180px] sm:max-w-[220px]"
          >
            <p className="text-sm text-warm-text leading-relaxed">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-end gap-2">
        <motion.button
          onClick={() => setShowMixer(v => !v)}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all shadow-md relative ${
            showMixer
              ? 'bg-warm-peach text-white'
              : 'bg-white/70 backdrop-blur-sm text-warm-peach hover:bg-warm-peach/20 border border-white/60'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="治愈电台"
        >
          <Music size={18} />
          {anyPlaying && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
          )}
        </motion.button>

        <motion.button
          onClick={handleClick}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full cursor-pointer relative"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-warm-peach to-[#f09080] shadow-lg" />
          <div className="absolute inset-1 rounded-full bg-gradient-to-br from-warm-peach/60 to-transparent" />
          <div className="absolute -inset-2 rounded-full bg-warm-peach/20 blur-md" />
          <div className="absolute top-2 left-3 w-3 h-2 rounded-full bg-white/40 rotate-[-20deg]" />
        </motion.button>
      </div>
    </div>
  );
}
