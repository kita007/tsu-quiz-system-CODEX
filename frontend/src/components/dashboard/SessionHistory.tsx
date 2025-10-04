import { Link } from 'react-router-dom';
import { QuizSession } from '../../types/quiz';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';

interface SessionHistoryProps {
  sessions: QuizSession[];
}

const SessionHistory: React.FC<SessionHistoryProps> = ({ sessions }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold text-slate-900">ประวัติการทำข้อสอบล่าสุด</h3>
      <span className="text-xs text-slate-500">แสดง 10 ครั้งล่าสุด</span>
    </div>
    <div className="mt-4 space-y-3">
      {sessions.length === 0 && <p className="text-sm text-slate-500">ยังไม่มีประวัติการทำข้อสอบ</p>}
      {sessions.map((session) => (
        <Link
          key={session._id}
          to={`/results/${session._id}`}
          className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
        >
          <div>
            <p className="font-semibold text-slate-900">คะแนน {session.scorePercentage}%</p>
            <p className="text-xs text-slate-500">
              {format(new Date(session.startTime), 'd MMM yyyy เวลา HH:mm น.', { locale: th })}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">ใช้เวลา {Math.round(session.timeSpent / 60)} นาที</p>
            <p className="text-xs font-semibold text-primary">ดูรายละเอียด</p>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

export default SessionHistory;
