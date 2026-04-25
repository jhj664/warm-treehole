import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import ConfirmModal from './ConfirmModal';
import MoodAnalysis from './MoodAnalysis';

function formatDate(isoStr) {
  const d = new Date(isoStr);
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

function getSummary(text, maxLen = 30) {
  return text.length > maxLen ? text.slice(0, maxLen) + '...' : text;
}

export default function HistoryDrawer({ entries, onClose, onClear }) {
  const [expandedId, setExpandedId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [tab, setTab] = useState('diary'); // 'diary' | 'analysis'

  return (
    <>
      <motion.div
        className="fixed inset-0 bg-black/10 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.aside
        className="fixed top-0 right-0 h-full w-full sm:w-[340px] bg-white/70 backdrop-blur-xl border-l border-white/60 shadow-2xl z-50 flex flex-col"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/40">
          <h2 className="font-serif text-lg text-warm-text">
            📖 记忆簿
            <span className="text-xs text-warm-muted ml-2 font-sans">共 {entries.length} 篇</span>
          </h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/50 transition-colors">
            <X size={20} className="text-warm-muted" />
          </button>
        </div>

        {/* Tab 切换 */}
        <div className="flex mx-3 mt-3 bg-white/40 rounded-full p-0.5">
          <button
            onClick={() => setTab('diary')}
            className={`flex-1 py-1.5 rounded-full text-xs transition-all ${
              tab === 'diary' ? 'bg-white text-warm-text shadow-sm' : 'text-warm-muted'
            }`}
          >
            📖 日记列表
          </button>
          <button
            onClick={() => setTab('analysis')}
            className={`flex-1 py-1.5 rounded-full text-xs transition-all ${
              tab === 'analysis' ? 'bg-white text-warm-text shadow-sm' : 'text-warm-muted'
            }`}
          >
            📊 情绪分析
          </button>
        </div>

        {/* Tab 内容 */}
        {tab === 'diary' ? (
          <>
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
              {entries.length === 0 ? (
                <div className="text-center py-12 text-warm-muted text-sm">
                  还没有日记<br />开始写下第一篇吧 🌸
                </div>
              ) : (
                entries.map(entry => (
                  <div key={entry.id}>
                    <button
                      onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
                      className={`w-full text-left p-3 rounded-xl transition-colors ${
                        expandedId === entry.id
                          ? 'bg-warm-peach/15 ring-1 ring-warm-peach/30'
                          : 'bg-white/40 hover:bg-white/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-lg">{entry.emoji}</span>
                        <span className="text-xs text-warm-muted">{formatDate(entry.date)}</span>
                      </div>
                      <p className="text-xs text-warm-text/70 mt-1 truncate">
                        {getSummary(entry.content)}
                      </p>
                    </button>

                    {/* 展开详情 */}
                    {expandedId === entry.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mx-3 mb-2 px-3 py-3 bg-white/50 rounded-xl text-xs text-warm-text/80"
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{entry.content}</p>
                        {entry.reply && (
                          <>
                            <div className="border-t border-white/40 my-2" />
                            <p className="text-warm-tea font-medium mb-1">💌 小暖的回信</p>
                            <p className="whitespace-pre-wrap leading-relaxed">{entry.reply}</p>
                          </>
                        )}
                      </motion.div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-4 border-t border-white/40">
              <button
                onClick={() => setShowConfirm(true)}
                disabled={entries.length === 0}
                className="w-full py-2 rounded-full text-sm text-warm-muted hover:text-red-400 border border-white/50 bg-white/30 hover:bg-white/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                🗑️ 清空记忆
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <MoodAnalysis entries={entries} />
          </div>
        )}
      </motion.aside>

      {showConfirm && (
        <ConfirmModal
          onConfirm={() => { onClear(); setShowConfirm(false); }}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
