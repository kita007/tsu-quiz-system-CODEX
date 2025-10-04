import classNames from 'classnames';
import { WeaknessInsight } from '../../types/quiz';

interface WeaknessListProps {
  weaknesses: WeaknessInsight[];
}

const priorityLabel: Record<WeaknessInsight['priority'], string> = {
  high: 'ควรทบทวนเร่งด่วน',
  medium: 'ควรทบทวนเพิ่มเติม',
  low: 'ทำได้ดี'
};

const WeaknessList: React.FC<WeaknessListProps> = ({ weaknesses }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold text-slate-900">หน่วยที่ควรทบทวน</h3>
      <span className="text-sm text-slate-500">เรียงตามความสำคัญ</span>
    </div>
    <div className="mt-4 space-y-4">
      {weaknesses.length === 0 && <p className="text-sm text-slate-500">เยี่ยม! คุณทำได้ดีทุกหน่วย</p>}
      {weaknesses.map((weakness) => (
        <div
          key={weakness.unitId}
          className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 transition hover:border-primary/40 hover:bg-primary/5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                หน่วยที่ {weakness.unitNumber ?? '-'}: {weakness.unitName ?? 'ไม่พบข้อมูล'}
              </p>
              <p className="text-xs text-slate-500">คะแนนเฉลี่ย {Math.round(weakness.accuracy * 100)}%</p>
            </div>
            <span
              className={classNames(
                'rounded-full px-3 py-1 text-xs font-semibold',
                weakness.priority === 'high'
                  ? 'bg-danger/10 text-danger'
                  : weakness.priority === 'medium'
                  ? 'bg-secondary/10 text-secondary'
                  : 'bg-success/10 text-success'
              )}
            >
              {priorityLabel[weakness.priority]}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default WeaknessList;
