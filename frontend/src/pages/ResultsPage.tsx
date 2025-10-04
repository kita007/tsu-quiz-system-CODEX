import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../utils/api-client';
import { QuizAnalytics } from '../types/quiz';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import classNames from 'classnames';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ResultsPage = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [results, setResults] = useState<QuizAnalytics | null>(location.state ?? null);

  useEffect(() => {
    if (!sessionId || results) return;
    const fetchResults = async () => {
      const response = await api.get<QuizAnalytics>(`/quiz/results/${sessionId}`);
      setResults(response.data);
    };
    void fetchResults();
  }, [sessionId, results]);

  if (!results) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  const chartData = {
    labels: results.answers.map((answer, index) => `ข้อ ${index + 1}`),
    datasets: [
      {
        label: 'เวลาที่ใช้ (วินาที)',
        data: results.answers.map((answer) => answer.timeSpent),
        backgroundColor: '#8B5CF6'
      }
    ]
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-wide text-secondary">ผลการทำข้อสอบ</p>
        <h1 className="mt-4 text-5xl font-bold text-slate-900">{results.session.scorePercentage}%</h1>
        <p className="mt-2 text-sm text-slate-500">
          ทำได้ {results.session.correctAnswers} จาก {results.session.totalQuestions} ข้อ ใช้เวลา{' '}
          {Math.round(results.session.timeSpent / 60)} นาที
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30"
          >
            กลับสู่แดชบอร์ด
          </button>
          <button
            className="rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary/10"
          >
            ส่งออกเป็น PDF
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">เวลาที่ใช้ตอบแต่ละข้อ</h2>
          <div className="mt-4 h-72">
            <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">หน่วยที่ควรให้ความสำคัญ</h2>
          <div className="mt-4 space-y-3">
            {results.analytics.unitInsights.map((insight, index) => (
              <div
                key={insight.unitId}
                className={classNames(
                  'rounded-xl border px-4 py-3 text-sm',
                  insight.priority === 'high'
                    ? 'border-danger/40 bg-danger/5 text-danger'
                    : insight.priority === 'medium'
                    ? 'border-secondary/40 bg-secondary/5 text-secondary'
                    : 'border-success/40 bg-success/5 text-success'
                )}
              >
                <p className="font-semibold">
                  หน่วยที่ {insight.unitNumber ?? index + 1}{' '}
                  {insight.unitName ? `: ${insight.unitName}` : ''}
                </p>
                <p>คะแนนเฉลี่ย {Math.round(insight.accuracy * 100)}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">รายละเอียดคำถาม</h2>
        <div className="mt-4 space-y-4">
          {results.answers.map((answer, index) => (
            <div
              key={answer._id}
              className={classNames(
                'rounded-xl border px-4 py-3 text-sm',
                answer.isCorrect
                  ? 'border-success/40 bg-success/5 text-success'
                  : 'border-danger/40 bg-danger/5 text-danger'
              )}
            >
              <p className="font-semibold">ข้อที่ {index + 1}</p>
              <p>คำตอบของคุณ: {answer.selectedAnswer}</p>
              <p>ใช้เวลา {answer.timeSpent} วินาที</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
