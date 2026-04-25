import DateDisplay from './DateDisplay';
import EmojiPicker from './EmojiPicker';
import useTheme from '../hooks/useTheme';

export default function DiaryInput({ emoji, onEmojiChange, content, onContentChange, onSubmit }) {
  const canSubmit = emoji && content.trim().length > 0;
  const theme = useTheme();

  return (
    <div className={`${theme.cardBg} backdrop-blur-md rounded-3xl border ${theme.cardBorder} shadow-md p-4 sm:p-6`}>
      <DateDisplay />

      <EmojiPicker selected={emoji} onSelect={onEmojiChange} />

      <textarea
        value={content}
        onChange={e => onContentChange(e.target.value)}
        placeholder="今天发生了什么？或者有什么想吐露的心声，都写在这里吧..."
        className={`w-full min-h-[140px] sm:min-h-[160px] ${theme.textareaBg} rounded-2xl p-4 text-sm ${theme.text} ${theme.placeholder} ${theme.textareaBorder} border focus:outline-none focus:ring-2 focus:ring-warm-peach/40 resize-y`}
        rows={6}
      />

      <div className="flex justify-end mt-4">
        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            canSubmit
              ? 'bg-gradient-to-r from-warm-peach to-[#f09080] text-white shadow-md hover:shadow-lg active:scale-95'
              : 'bg-gray-200/50 text-gray-400 cursor-not-allowed'
          }`}
        >
          💌 投递给小暖
        </button>
      </div>
    </div>
  );
}
