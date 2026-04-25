import { motion } from 'framer-motion';
import { Play, Pause, Trash2 } from 'lucide-react';

export default function SoundCard({ track, onToggle, onVolumeChange, onRemove }) {
  return (
    <div className="bg-white/60 rounded-2xl p-3 border border-white/50">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 flex-1">
          <button
            onClick={() => onToggle(track.id)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all shadow-sm ${
              track.playing
                ? 'bg-warm-peach text-white'
                : 'bg-white text-warm-muted hover:bg-warm-peach/20'
            }`}
          >
            {track.playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>
          
          <div className="flex-1 min-w-0">
            <span className="text-sm text-warm-text font-medium block truncate">
              {track.emoji} {track.name}
            </span>
            {track.type === 'local' && (
              <span className="text-[10px] text-warm-muted">本地文件</span>
            )}
          </div>
        </div>

        {track.playing && (
          <motion.div
            className="flex items-center gap-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.span
              className="w-1 h-3 bg-warm-peach rounded-full"
              animate={{ height: [4, 12, 6, 14, 8] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
            <motion.span
              className="w-1 h-3 bg-warm-peach rounded-full"
              animate={{ height: [8, 6, 14, 10, 12] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
            <motion.span
              className="w-1 h-3 bg-warm-peach rounded-full"
              animate={{ height: [12, 8, 10, 14, 6] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />
          </motion.div>
        )}

        {onRemove && (
          <button
            onClick={onRemove}
            className="p-2 rounded-lg hover:bg-red-50 text-warm-muted hover:text-red-400 transition-colors"
            title="删除"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[10px] text-warm-muted">🔈</span>
        <input
          type="range"
          min="0"
          max="100"
          value={track.volume || 50}
          onChange={e => onVolumeChange(track.id, Number(e.target.value))}
          className="flex-1 h-1.5 cursor-pointer accent-warm-peach"
          style={{ 
            background: `linear-gradient(to right, #F8AD9D ${track.volume || 50}%, #E5E0DB ${track.volume || 50}%)`
          }}
        />
        <span className="text-[10px] text-warm-muted">🔊</span>
      </div>
    </div>
  );
}
