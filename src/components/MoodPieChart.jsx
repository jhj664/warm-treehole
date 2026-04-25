import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { getMoodDistribution } from '../utils/moodStats';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MoodPieChart({ entries, days = 30 }) {
  const data = getMoodDistribution(entries, days);
  const hasData = data.some(d => d.count > 0);

  if (!hasData) {
    return <div className="text-center text-xs text-warm-muted py-8">尚无足够数据</div>;
  }

  const chartData = {
    labels: data.map(d => `${d.emoji} ${d.percentage}%`),
    datasets: [{
      data: data.map(d => d.count),
      backgroundColor: data.map(d => d.color),
      borderColor: 'rgba(255,255,255,0.8)',
      borderWidth: 2,
      hoverBorderColor: 'rgba(255,255,255,1)',
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label} · ${ctx.raw} 天`,
        },
      },
    },
  };

  return (
    <div>
      <div className="h-[140px] mb-2">
        <Doughnut data={chartData} options={options} />
      </div>
      <div className="grid grid-cols-2 gap-1 text-xs text-warm-text/70">
        {data.map(d => (
          <div key={d.emoji} className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
            <span>{d.emoji}</span>
            <span className="text-warm-muted ml-auto">{d.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
