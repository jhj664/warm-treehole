import { useState, useEffect } from 'react';
import { streamAIChat } from '../hooks/useAIStream';
import { getWeeklySummary } from '../utils/moodStats';

const REPORT_PROMPT = `你是一个名叫'小暖'的治愈系倾听精灵。基于用户近 7 天的情绪变化和日记内容，生成一段 100-150 字的温柔心情小结。
要点：回顾本周情绪变化趋势，指出一个亮点，给予温暖的鼓励。
不要使用分点列表，用自然段落表达。
用"亲爱的朋友"开头，"永远支持你的小暖 🌻"结尾。`;

export default function WeeklyReport({ entries }) {
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const { count } = getWeeklySummary(entries);
    if (count < 3) return;

    setLoading(true);
    let text = '';
    streamAIChat(
      REPORT_PROMPT,
      `我本周情绪数据：${JSON.stringify(getWeeklySummary(entries))}`,
      (chunk) => { text += chunk; setReport(text); },
      () => { setError(true); setLoading(false); },
      () => { setLoading(false); }
    );
  }, [entries]);

  const summary = getWeeklySummary(entries);

  if (summary.count < 3) {
    return (
      <div className="text-center text-xs text-warm-muted py-6">
        🌱 再写 {3 - summary.count} 篇日记就能生成心情周报啦
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-xs text-warm-muted py-4">
        小暖正在努力理解你的心情...
      </div>
    );
  }

  return (
    <div className="bg-white/50 rounded-2xl p-4 mt-4">
      <div className="text-xs text-warm-tea font-medium mb-2">📝 本周心情小结</div>
      {loading && !report ? (
        <div className="text-xs text-warm-muted animate-pulse">小暖在回顾你的这一周...</div>
      ) : (
        <div className="text-xs leading-relaxed text-warm-text/80 font-serif whitespace-pre-wrap">
          {report}
        </div>
      )}
      {report && (
        <div className="text-[9px] text-warm-muted/60 mt-2 text-right">
          由小暖生成 · 基于你的 {summary.count} 篇日记
        </div>
      )}
    </div>
  );
}
