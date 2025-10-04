import { ChartPieIcon, ClockIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

interface StatsCardsProps {
  totalQuestions: number;
  correctAnswers: number;
  averageScore: number;
  totalTimeSpent: number;
}

const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes} นาที ${remainder} วินาที`;
};

const StatsCards: React.FC<StatsCardsProps> = ({
  totalQuestions,
  correctAnswers,
  averageScore,
  totalTimeSpent
}) => (
  <div className="grid gap-4 md:grid-cols-3">
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <QuestionMarkCircleIcon className="h-8 w-8 text-primary" />
      <p className="mt-4 text-sm text-slate-500">ข้อที่ทำทั้งหมด</p>
      <p className="text-2xl font-semibold text-slate-900">{totalQuestions.toLocaleString()} ข้อ</p>
      <p className="mt-1 text-sm text-success">ถูก {correctAnswers.toLocaleString()} ข้อ</p>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <ChartPieIcon className="h-8 w-8 text-secondary" />
      <p className="mt-4 text-sm text-slate-500">คะแนนเฉลี่ย</p>
      <p className="text-2xl font-semibold text-slate-900">{averageScore.toFixed(1)}%</p>
      <p className="mt-1 text-sm text-slate-500">อัปเดตจากการทำข้อสอบล่าสุด</p>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <ClockIcon className="h-8 w-8 text-success" />
      <p className="mt-4 text-sm text-slate-500">เวลาที่ใช้รวม</p>
      <p className="text-2xl font-semibold text-slate-900">{formatDuration(totalTimeSpent)}</p>
      <p className="mt-1 text-sm text-slate-500">เก็บข้อมูลจากทุกหน่วยที่ทำ</p>
    </div>
  </div>
);

export default StatsCards;
