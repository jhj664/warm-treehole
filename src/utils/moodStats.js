const EMOJI_VALUES = { '☀️': 4, '☁️': 3, '🌧️': 2, '🌩️': 1 };
const EMOJI_COLORS = { '☀️': '#F8AD9D', '☁️': '#D4A373', '🌧️': '#A3B18A', '🌩️': '#B0A0C9' };

export function getMoodDistribution(entries, days = 30) {
  const cutoff = Date.now() - days * 86400000;
  const filtered = entries.filter(e => e.timestamp > cutoff);
  const counts = { '☀️': 0, '☁️': 0, '🌧️': 0, '🌩️': 0 };
  filtered.forEach(e => { if (counts[e.emoji] !== undefined) counts[e.emoji]++; });
  const total = filtered.length || 1;
  return Object.entries(counts).map(([emoji, count]) => ({
    emoji,
    count,
    percentage: Math.round((count / total) * 100),
    color: EMOJI_COLORS[emoji],
  }));
}

export function getMoodTrend(entries, days = 7) {
  const cutoff = Date.now() - days * 86400000;
  const filtered = entries.filter(e => e.timestamp > cutoff);
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(Date.now() - i * 86400000);
    const dateStr = date.toISOString().slice(0, 10);
    const entry = filtered.find(e => e.date.slice(0, 10) === dateStr);
    result.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      value: entry ? EMOJI_VALUES[entry.emoji] || 0 : null,
      emoji: entry ? entry.emoji : null,
    });
  }
  return result;
}

export function getHeatmapData(entries, year, month) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();
  const result = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const entry = entries.find(e => e.date.slice(0, 10) === dateStr);
    result.push({
      date: d,
      dayOfWeek: (firstDay + d - 1) % 7,
      emoji: entry ? entry.emoji : null,
    });
  }
  return result;
}

export function getWeeklySummary(entries) {
  const cutoff = Date.now() - 7 * 86400000;
  const weekEntries = entries.filter(e => e.timestamp > cutoff);
  const distribution = getMoodDistribution(weekEntries, 7);
  const topEmoji = distribution.reduce((a, b) => a.count > b.count ? a : b, distribution[0]);
  return {
    count: weekEntries.length,
    topEmoji: topEmoji?.emoji || '☁️',
    topLabel: topEmoji?.emoji === '☀️' ? '开心' : topEmoji?.emoji === '☁️' ? '平静' : topEmoji?.emoji === '🌧️' ? '难过' : '焦虑',
    distribution,
  };
}

export { EMOJI_COLORS, EMOJI_VALUES };
