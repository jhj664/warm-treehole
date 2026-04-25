import { useState, useRef, useCallback, useEffect } from 'react';

const DEFAULT_SOUNDS = [];

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export default function useAudioMixer(localStorageKey = 'warm-treehole-audio-playlist') {
  const audioRefs = useRef({});
  const [playingStates, setPlayingStates] = useState({});

  const [playlist, setPlaylist] = useState(() => {
    const saved = localStorage.getItem(localStorageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.some(t => !t.src && t.type === 'online')) {
          localStorage.removeItem(localStorageKey);
          return DEFAULT_SOUNDS;
        }
        return parsed;
      } catch {
        return DEFAULT_SOUNDS;
      }
    }
    return DEFAULT_SOUNDS;
  });

  useEffect(() => {
    localStorage.setItem(localStorageKey, JSON.stringify(playlist));
  }, [playlist, localStorageKey]);

  const playSound = useCallback((id) => {
    const track = playlist.find(t => t.id === id);
    if (!track || !track.src) return;

    const audio = new Audio();
    audio.loop = true;
    audio.volume = (track.volume || 50) / 100;
    audio.src = track.src;
    
    audio.play()
      .then(() => {
        audioRefs.current[id] = audio;
        setPlayingStates(prev => ({ ...prev, [id]: true }));
      })
      .catch(err => {
        console.error('播放失败:', err);
      });
  }, [playlist]);

  const pauseSound = useCallback((id) => {
    const audio = audioRefs.current[id];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      delete audioRefs.current[id];
    }
    setPlayingStates(prev => ({ ...prev, [id]: false }));
  }, []);

  const toggle = useCallback((id) => {
    const isPlaying = playingStates[id];
    if (isPlaying) {
      pauseSound(id);
    } else {
      playSound(id);
    }
  }, [playingStates, playSound, pauseSound]);

  const setVolume = useCallback((id, vol) => {
    const audio = audioRefs.current[id];
    if (audio) {
      audio.volume = vol / 100;
    }
    setPlaylist(prev => prev.map(t => 
      t.id === id ? { ...t, volume: vol } : t
    ));
  }, []);

  const addLocalAudio = useCallback((file) => {
    const id = generateId();
    const src = URL.createObjectURL(file);
    const name = file.name.replace(/\.[^/.]+$/, '').slice(0, 12);

    const newTrack = {
      id,
      emoji: '🎵',
      name,
      type: 'local',
      src,
      playing: false,
      volume: 50,
    };

    setPlaylist(prev => [...prev, newTrack]);
    return id;
  }, []);

  const removeTrack = useCallback((id) => {
    pauseSound(id);
    const audio = audioRefs.current[id];
    if (audio) {
      audio.pause();
      audio.src = '';
      delete audioRefs.current[id];
    }
    setPlaylist(prev => prev.filter(t => t.id !== id));
  }, [pauseSound]);

  const pauseAll = useCallback(() => {
    Object.keys(audioRefs.current).forEach(id => {
      const audio = audioRefs.current[id];
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
    audioRefs.current = {};
    setPlayingStates({});
  }, []);

  const resumeAll = useCallback(() => {
    playlist.forEach(t => {
      if (t.volume > 0 && t.src) {
        playSound(t.id);
      }
    });
  }, [playlist, playSound]);

  const getPlayingState = useCallback((id) => {
    return playingStates[id] || false;
  }, [playingStates]);

  useEffect(() => {
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        audio.pause();
        audio.src = '';
      });
      audioRefs.current = {};
    };
  }, []);

  return {
    playlist,
    toggle,
    setVolume,
    addLocalAudio,
    removeTrack,
    pauseAll,
    resumeAll,
    getPlayingState,
  };
}
