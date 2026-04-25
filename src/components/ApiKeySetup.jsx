import { useState } from 'react';
import { motion } from 'framer-motion';
import { DEFAULT_ENDPOINT, DEFAULT_MODEL } from '../utils/constants';

export default function ApiKeySetup({ onSaved }) {
  const [key, setKey] = useState('');
  const [endpoint, setEndpoint] = useState(DEFAULT_ENDPOINT);
  const [model, setModel] = useState(DEFAULT_MODEL);

  const handleSave = () => {
    if (!key.trim()) return;
    localStorage.setItem('warm-treehole-apikey', key.trim());
    localStorage.setItem('warm-treehole-endpoint', endpoint.trim());
    localStorage.setItem('warm-treehole-model', model.trim());
    onSaved();
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-[70] px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/20" />

      <motion.div
        className="relative bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 shadow-xl p-6 w-full max-w-[380px]"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        <div className="text-center mb-4">
          <div className="text-3xl mb-2">🔑</div>
          <h3 className="text-base font-medium text-warm-text">连接小暖</h3>
          <p className="text-xs text-warm-muted mt-1">输入硅基流动的 API Key 来激活小暖</p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs text-warm-muted block mb-1">API Key</label>
            <input
              type="password"
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="sk-..."
              className="w-full px-3 py-2.5 rounded-xl bg-white/60 border border-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-warm-peach/40"
            />
          </div>
          <div>
            <label className="text-xs text-warm-muted block mb-1">API 端点</label>
            <input
              type="text"
              value={endpoint}
              onChange={e => setEndpoint(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/60 border border-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-warm-peach/40"
            />
          </div>
          <div>
            <label className="text-xs text-warm-muted block mb-1">模型名称</label>
            <input
              type="text"
              value={model}
              onChange={e => setModel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/60 border border-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-warm-peach/40"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={!key.trim()}
          className="w-full mt-5 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-warm-peach to-[#f09080] text-white shadow-md hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          🎀 开始使用
        </button>
      </motion.div>
    </motion.div>
  );
}
