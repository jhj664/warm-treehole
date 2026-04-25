import { motion } from 'framer-motion';

export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-[60] px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black/15" onClick={onCancel} />

      {/* 弹窗 */}
      <motion.div
        className="relative bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 shadow-xl p-6 w-full max-w-[320px] text-center"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        <div className="text-3xl mb-3">😢</div>
        <h3 className="text-base font-medium text-warm-text mb-1">真的要清空吗？</h3>
        <p className="text-xs text-warm-muted mb-5">所有日记和小暖的回信都将被永久删除</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-full text-sm bg-white/60 border border-white/60 text-warm-text hover:bg-white/80 transition-all"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-full text-sm bg-gradient-to-r from-warm-peach to-[#f09080] text-white shadow-md hover:shadow-lg transition-all"
          >
            确认清空
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
