import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import WarmBackground from './components/WarmBackground';
import Header from './components/Header';
import DiaryView from './components/DiaryView';
import CompanionWidget from './components/CompanionWidget';
import HistoryDrawer from './components/HistoryDrawer';
import ApiKeySetup from './components/ApiKeySetup';
import MoodBottle from './components/MoodBottle';
import BreathingCircle from './components/BreathingCircle';
import HealingPlant from './components/HealingPlant';
import DailyEcho from './components/DailyEcho';
import Polaroid from './components/Polaroid';
import DailyFortune from './components/DailyFortune';
import { useLocalStorage } from './hooks/useLocalStorage';
import { streamAIReply } from './hooks/useAIStream';
import useAudioMixer from './hooks/useAudioMixer';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export default function App() {
  const [entries, setEntries] = useLocalStorage([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [emoji, setEmoji] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('input');
  const [reply, setReply] = useState('');

  const apiKey = localStorage.getItem('warm-treehole-apikey');
  const [showApiSetup, setShowApiSetup] = useState(!apiKey);

  const audioMixer = useAudioMixer();

  useEffect(() => {
    const savedModel = localStorage.getItem('warm-treehole-model');
    if (savedModel === 'deepseek-ai/DeepSeek-V2.5') {
      localStorage.setItem('warm-treehole-model', 'deepseek-ai/DeepSeek-V3.2');
    }
  }, []);

  const handleSubmit = useCallback(() => {
    if (!emoji || !content.trim()) return;
    setStatus('sending');
    setReply('');

    const entryId = generateId();
    let accumulatedReply = '';

    streamAIReply(
      emoji,
      content.trim(),
      (chunk) => {
        accumulatedReply += chunk;
        setReply(accumulatedReply);
        setStatus(prev => prev === 'sending' ? 'reply' : prev);
      },
      (errorMsg) => {
        const fallback = `亲爱的朋友：\n\n看到你今天的心情是${emoji}，我想给你一个温暖的拥抱。\n\n抱歉小暖暂时没法正常回信（${errorMsg}），但请相信我一直在这里陪伴你。\n\n永远支持你的小暖 🌻`;
        accumulatedReply = fallback;
        setReply(fallback);
        setStatus('reply');
        setEntries(prev => prev.map(e =>
          e.id === entryId ? { ...e, reply: fallback } : e
        ));
      },
      () => {
        const finalReply = accumulatedReply || '（回信未完成）';
        setReply(finalReply);
        setEntries(prev => prev.map(e =>
          e.id === entryId ? { ...e, reply: finalReply } : e
        ));
      }
    );

    const newEntry = {
      id: entryId,
      date: new Date().toISOString(),
      emoji,
      content: content.trim(),
      reply: '',
      timestamp: Date.now(),
    };
    setEntries(prev => [newEntry, ...prev]);
  }, [emoji, content, setEntries]);

  const handleClearAll = useCallback(() => {
    setEntries([]);
    setDrawerOpen(false);
  }, [setEntries]);

  const handleNewDiary = useCallback(() => {
    setEmoji('');
    setContent('');
    setReply('');
    setStatus('input');
  }, []);

  const handleApiKeySaved = useCallback(() => {
    setShowApiSetup(false);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="noise-overlay" />
      <WarmBackground />
      
      <Header
        onOpenDrawer={() => setDrawerOpen(true)}
        entryCount={entries.length}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          <aside className="col-span-1 md:col-span-3 flex flex-col gap-6 hidden md:block">
            <div className="min-h-[16rem]">
              <MoodBottle currentEmoji={emoji} />
            </div>
            <Polaroid />
            <DailyFortune />
          </aside>

          <section className="col-span-1 md:col-span-6 flex flex-col gap-6">
            <DiaryView
              status={status}
              emoji={emoji}
              onEmojiChange={setEmoji}
              content={content}
              onContentChange={setContent}
              reply={reply}
              onSubmit={handleSubmit}
            />

            {status === 'reply' && (
              <div className="flex justify-center">
                <button
                  onClick={handleNewDiary}
                  className="px-6 py-2.5 rounded-full text-sm font-medium bg-white/60 backdrop-blur-sm border border-white/70 text-warm-tea hover:bg-white/80 transition-all"
                >
                  ✏️ 写一篇新日记
                </button>
              </div>
            )}

            <DailyEcho entries={entries} />
          </section>

          <aside className="col-span-1 md:col-span-3 flex flex-col gap-4 hidden md:block">
            <BreathingCircle />
            <HealingPlant entries={entries} />
          </aside>

        </div>
      </main>

      <CompanionWidget 
        audioMixer={audioMixer}
      />

      <AnimatePresence>
        {drawerOpen && (
          <HistoryDrawer
            entries={entries}
            onClose={() => setDrawerOpen(false)}
            onClear={handleClearAll}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showApiSetup && (
          <ApiKeySetup onSaved={handleApiKeySaved} />
        )}
      </AnimatePresence>
    </div>
  );
}
