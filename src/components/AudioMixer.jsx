import { useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Upload, Music } from 'lucide-react';
import SoundCard from './SoundCard';

export default function AudioMixer({ 
  playlist, 
  onToggle, 
  onVolumeChange, 
  onAddAudio,
  onRemoveTrack,
  onPauseAll,
  onResumeAll,
  onClose,
  getPlayingState 
}) {
  const fileInputRef = useRef(null);

  const anyPlaying = playlist.some(t => getPlayingState(t.id));

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach(file => {
        if (file.type.startsWith('audio/')) {
          onAddAudio(file);
        }
      });
    }
    e.target.value = '';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="absolute bottom-20 right-0 w-[300px] bg-white/85 backdrop-blur-xl rounded-3xl border border-white/70 shadow-xl p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-warm-text">🎵 治愈电台</h3>
        <button 
          onClick={onClose} 
          className="p-1 rounded-full hover:bg-white/50 transition-colors"
          title="最小化"
        >
          <X size={16} className="text-warm-muted" />
        </button>
      </div>

      <div className="space-y-2 mb-3 max-h-[240px] overflow-y-auto scrollbar-thin">
        {playlist.length > 0 ? (
          playlist.map(track => (
            <SoundCard
              key={track.id}
              track={{ ...track, playing: getPlayingState(track.id) }}
              onToggle={() => onToggle(track.id)}
              onVolumeChange={(id, vol) => onVolumeChange(id, vol)}
              onRemove={track.type === 'local' ? () => onRemoveTrack(track.id) : null}
            />
          ))
        ) : (
          <div className="text-center py-6 text-warm-muted">
            <Music size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-xs">暂无音频</p>
            <p className="text-[10px] mt-1">请点击下方添加本地音频</p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />

      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full py-2.5 rounded-2xl text-sm border border-dashed border-warm-peach/50 bg-warm-cream/50 text-warm-text hover:bg-warm-peach/20 transition-all flex items-center justify-center gap-2 mb-3"
      >
        <Upload size={16} />
        添加本地音频
      </button>

      <div className="flex gap-2">
        <button
          onClick={onPauseAll}
          disabled={!anyPlaying}
          className="flex-1 py-2 rounded-full text-xs border border-white/60 bg-white/40 text-warm-text hover:bg-white/60 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          🔇 暂停全部
        </button>
        <button
          onClick={onResumeAll}
          disabled={anyPlaying || playlist.length === 0}
          className="flex-1 py-2 rounded-full text-xs border border-white/60 bg-white/40 text-warm-text hover:bg-white/60 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ▶ 恢复播放
        </button>
      </div>
    </motion.div>
  );
}
