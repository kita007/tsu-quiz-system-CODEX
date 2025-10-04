import { BoltIcon, ArrowPathRoundedSquareIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const QuickActions = () => (
  <div
    id="quick-actions"
    className="rounded-2xl border border-slate-200 bg-gradient-to-r from-primary/10 via-white to-secondary/10 p-6 shadow-sm"
  >
    <h3 className="text-lg font-semibold text-slate-900">เริ่มต้นอย่างรวดเร็ว</h3>
    <p className="mt-1 text-sm text-slate-500">เลือกการกระทำที่ต้องการ เพื่อพัฒนาจุดอ่อนของคุณทันที</p>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <Link
        to="/dashboard?mode=random"
        className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        <ArrowPathRoundedSquareIcon className="h-8 w-8 text-primary" />
        <div>
          <p className="font-semibold text-slate-900">ทำข้อสอบสุ่ม</p>
          <p className="text-xs text-slate-500">ระบบจะเลือกหน่วยที่คุณควรฝึกฝนให้โดยอัตโนมัติ</p>
        </div>
      </Link>
      <Link
        to="/dashboard?mode=review"
        className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        <BoltIcon className="h-8 w-8 text-secondary" />
        <div>
          <p className="font-semibold text-slate-900">ทบทวนข้อที่ผิด</p>
          <p className="text-xs text-slate-500">ดูเฉลยละเอียดและแหล่งอ้างอิงสำหรับข้อที่ตอบผิด</p>
        </div>
      </Link>
    </div>
  </div>
);

export default QuickActions;
