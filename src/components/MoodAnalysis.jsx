import { useState } from 'react';
import MoodHeatmap from './MoodHeatmap';
import MoodPieChart from './MoodPieChart';
import MoodTrendLine from './MoodTrendLine';
import WeeklyReport from './WeeklyReport';

export default function MoodAnalysis({ entries }) {
  const [timeRange, setTimeRange] = useState(7);

  return (
    <div className="px-3 py-4 space-y-4">
      {/* 时间范围切换 */}
      <div className="flex gap-1 bg-white/40 rounded-full p-0.5">
        <button
          onClick={() => setTimeRange(7)}
          className={`flex-1 py-1 rounded-full text-xs transition-all ${
            timeRange === 7 ? 'bg-warm-peach text-white shadow-sm' : 'text-warm-muted'
          }`}
        >7 天</button>
        <button
          onClick={() => setTimeRange(30)}
          className={`flex-1 py-1 rounded-full text-xs transition-all ${
            timeRange === 30 ? 'bg-warm-peach text-white shadow-sm' : 'text-warm-muted'
          }`}
        >30 天</button>
      </div>

      {/* 热力图 */}
      <div className="bg-white/40 rounded-2xl p-3">
        <h4 className="text-xs text-warm-muted mb-2">📅 情绪热力图</h4>
        <MoodHeatmap entries={entries} />
      </div>

      {/* 饼图 */}
      <div className="bg-white/40 rounded-2xl p-3">
        <h4 className="text-xs text-warm-muted mb-2">🎯 情绪分布</h4>
        <MoodPieChart entries={entries} days={timeRange} />
      </div>

      {/* 趋势折线 */}
      <div className="bg-white/40 rounded-2xl p-3">
        <h4 className="text-xs text-warm-muted mb-2">📈 情绪走势</h4>
        <MoodTrendLine entries={entries} days={timeRange} />
      </div>

      {/* AI 周报 */}
      <WeeklyReport entries={entries} />
    </div>
  );
}
