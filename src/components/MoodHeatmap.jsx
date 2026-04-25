import { useState } from 'react';
import { motion } from 'framer-motion';
import { getHeatmapData, EMOJI_COLORS } from '../utils/moodStats';

const MONTH_NAMES = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
const WEEK_LABELS = ['日', '一', '二', '三', '四', '五', '六'];

export default function MoodHeatmap({ entries }) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);

  const data = getHeatmapData(entries, year, month);
  const rows = [];
  let currentRow = [];
  data.forEach((d, i) => {
    if (i === 0) {
      for (let b = 0; b < d.dayOfWeek; b++) currentRow.push(null);
    }
    currentRow.push(d);
    if (d.dayOfWeek === 6) {
      rows.push(currentRow);
      currentRow = [];
    }
  });
  if (currentRow.length > 0) rows.push(currentRow);

  const prevMonth = () => month === 1 ? (setMonth(12), setYear(y => y - 1)) : setMonth(m => m - 1);
  const nextMonth = () => month === 12 ? (setMonth(1), setYear(y => y + 1)) : setMonth(m => m + 1);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <button onClick={prevMonth} className="text-xs text-warm-muted hover:text-warm-text">‹</button>
        <span className="text-xs text-warm-text font-medium">{year}年{MONTH_NAMES[month - 1]}</span>
        <button onClick={nextMonth} className="text-xs text-warm-muted hover:text-warm-text">›</button>
      </div>

      <div className="flex gap-0.5 mb-1">
        {WEEK_LABELS.map(w => (
          <div key={w} className="w-6 h-3 flex items-center justify-center text-[9px] text-warm-muted">{w}</div>
        ))}
      </div>

      {rows.map((row, ri) => (
        <div key={ri} className="flex gap-0.5 mb-0.5">
          {row.map((d, i) => (
            <motion.div
              key={i}
              className="w-6 h-6 rounded-[3px]"
              style={{ background: d?.emoji ? EMOJI_COLORS[d.emoji] : '#f0ebe5' }}
              whileHover={{ scale: 1.3 }}
              title={d?.emoji ? `${d.date}日 ${d.emoji}` : d?.date ? `${d.date}日` : ''}
            />
          ))}
        </div>
      ))}

      <div className="flex justify-end gap-2 mt-1.5 text-[9px] text-warm-muted">
        <span>☀️ 开心</span><span>☁️ 平静</span><span>🌧️ 难过</span><span>🌩️ 焦虑</span>
      </div>
    </div>
  );
}
