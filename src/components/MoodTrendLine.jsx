import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler } from 'chart.js';
import { getMoodTrend, EMOJI_COLORS } from '../utils/moodStats';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function MoodTrendLine({ entries, days = 7 }) {
  const data = getMoodTrend(entries, days);

  const chartData = {
    labels: data.map(d => d.date),
    datasets: [{
      data: data.map(d => d.value),
      borderColor: '#F8AD9D',
      backgroundColor: 'rgba(248, 173, 157, 0.15)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: data.map(d => d.emoji ? EMOJI_COLORS[d.emoji] : '#f0ebe5'),
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointHoverRadius: 6,
      spanGaps: false,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        min: 0,
        max: 5,
        ticks: {
          stepSize: 1,
          callback: (v) => ({ 1: '😢', 2: '😔', 3: '😐', 4: '😊' }[v] || ''),
          font: { size: 14 },
        },
        grid: { display: false },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 10 }, color: '#999' },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => ctx.raw ? `心情值 ${ctx.raw}/4` : '无数据',
        },
      },
      legend: { display: false },
    },
  };

  return (
    <div className="h-[160px]">
      <Line data={chartData} options={options} />
    </div>
  );
}
