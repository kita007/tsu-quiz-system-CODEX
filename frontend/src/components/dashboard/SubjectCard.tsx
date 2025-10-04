import { Link } from 'react-router-dom';
import { Subject } from '../../types/quiz';

interface SubjectCardProps {
  subject: Subject;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">{subject.subjectCode}</p>
        <h3 className="mt-2 text-lg font-semibold text-slate-900">{subject.subjectName}</h3>
        <p className="mt-2 text-sm text-slate-500">{subject.description}</p>
      </div>
      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
        {subject.units.length} หน่วย
      </span>
    </div>
    <div className="mt-4 grid gap-2 text-sm text-slate-500">
      {subject.units.slice(0, 4).map((unit) => (
        <div key={unit._id} className="flex items-center justify-between">
          <span>
            หน่วยที่ {unit.unitNumber}: {unit.unitName}
          </span>
          <Link
            to={`/quiz/${unit._id}`}
            className="text-primary hover:underline"
          >
            ทำข้อสอบ
          </Link>
        </div>
      ))}
      {subject.units.length > 4 && <p className="text-xs">และอีก {subject.units.length - 4} หน่วย</p>}
    </div>
  </div>
);

export default SubjectCard;
