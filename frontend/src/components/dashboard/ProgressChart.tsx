import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { QuizSession } from '../../types/quiz';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface ProgressChartProps {
  sessions: QuizSession[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ sessions }) => {
  const chartData = {
    labels: sessions.map((session) => new Date(session.startTime).toLocaleDateString('th-TH')),
    datasets: [
      {
        label: 'คะแนน (%)',
        data: sessions.map((session) => session.scorePercentage),
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59,130,246,0.2)',
        tension: 0.4,
        fill: true,
        pointRadius: 5
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(148, 163, 184, 0.2)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    },
    plugins: {
      legend: {
        position: 'top' as const
      },
      tooltip: {
        callbacks: {
          label: (context: { formattedValue: string }) => `คะแนน ${context.formattedValue}%`
        }
      }
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">กราฟความก้าวหน้า</h3>
        <span className="text-xs text-slate-500">อัปเดตอัตโนมัติทุกครั้งที่ทำข้อสอบ</span>
      </div>
      <div className="mt-6 h-72">
        {sessions.length > 0 ? (
          <Line data={chartData} options={options} />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            ยังไม่มีข้อมูล กรุณาเริ่มทำข้อสอบครั้งแรก
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressChart;
