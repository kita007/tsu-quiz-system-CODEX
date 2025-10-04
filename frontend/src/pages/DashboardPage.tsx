import { useEffect, useState } from 'react';
import StatsCards from '../components/dashboard/StatsCards';
import SubjectCard from '../components/dashboard/SubjectCard';
import ProgressChart from '../components/dashboard/ProgressChart';
import WeaknessList from '../components/dashboard/WeaknessList';
import SessionHistory from '../components/dashboard/SessionHistory';
import QuickActions from '../components/dashboard/QuickActions';
import { DashboardStats, Subject } from '../types/quiz';
import { api } from '../utils/api-client';

const DashboardPage = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [dashboard, setDashboard] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [subjectResponse, dashboardResponse] = await Promise.all([
          api.get<{ subjects: Subject[] }>('/subjects'),
          api.get<DashboardStats>('/dashboard')
        ]);
        setSubjects(subjectResponse.data.subjects);
        setDashboard(dashboardResponse.data);
      } finally {
        setLoading(false);
      }
    };

    void loadDashboard();
  }, []);

  if (loading || !dashboard) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">สวัสดี! พร้อมติวสอบวันนี้หรือยัง?</h1>
        <p className="mt-2 text-sm text-slate-500">
          ติดตามความก้าวหน้า วิเคราะห์จุดอ่อน และเริ่มทำข้อสอบสุ่มได้จากแดชบอร์ดนี้
        </p>
      </div>

      <StatsCards
        totalQuestions={dashboard.stats.totalQuestions}
        correctAnswers={dashboard.stats.correctAnswers}
        averageScore={dashboard.stats.averageScore}
        totalTimeSpent={dashboard.stats.totalTimeSpent}
      />

      <QuickActions />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {subjects.map((subject) => (
              <SubjectCard key={subject._id} subject={subject} />
            ))}
          </div>
          <ProgressChart sessions={dashboard.sessions} />
        </div>
        <div className="space-y-6">
          <WeaknessList weaknesses={dashboard.weaknesses} />
          <SessionHistory sessions={dashboard.sessions} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
