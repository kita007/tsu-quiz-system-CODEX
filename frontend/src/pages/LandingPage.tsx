import { Link } from 'react-router-dom';
import { AcademicCapIcon, ChartBarIcon, ClockIcon } from '@heroicons/react/24/outline';

const features = [
  {
    title: 'รู้จุดอ่อนแบบเฉพาะตัว',
    description: 'ระบบวิเคราะห์คะแนนรายหน่วย ช่วยจัดลำดับความสำคัญในการทบทวน',
    icon: ChartBarIcon
  },
  {
    title: 'ประหยัดเวลาเตรียมสอบ',
    description: 'ทำข้อสอบปรนัยได้ทุกที่ทุกเวลา พร้อมบันทึกความก้าวหน้าอัตโนมัติ',
    icon: ClockIcon
  },
  {
    title: 'เสริมความมั่นใจก่อนสอบจริง',
    description: 'ฝึกทำข้อสอบเสมือนจริง พร้อมเฉลยละเอียดและแหล่งอ้างอิงที่เชื่อถือได้',
    icon: AcademicCapIcon
  }
];

const LandingPage = () => {
  return (
    <div className="bg-gradient-to-b from-white to-slate-100">
      <section className="mx-auto flex max-w-content flex-col items-center gap-10 px-4 py-20 text-center md:flex-row md:text-left">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
            ระบบติวสอบออนไลน์สำหรับ มสธ.
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            เตรียมพร้อมสอบ มสธ. อย่างมั่นใจ ด้วยแพลตฟอร์มเดียวครบวงจร
          </h1>
          <p className="text-lg text-slate-600">
            ทำข้อสอบปรนัยเสมือนจริง วิเคราะห์จุดอ่อนแบบเรียลไทม์ และติดตามความก้าวหน้าของคุณ
            ด้วยแดชบอร์ดสวยงามและใช้งานง่าย พร้อมพร้อมใช้งานบนทุกอุปกรณ์
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/register"
              className="rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-center text-base font-semibold text-white shadow-lg shadow-primary/30"
            >
              เริ่มใช้งานฟรี
            </Link>
            <Link
              to="/login"
              className="rounded-full border border-primary px-6 py-3 text-center text-base font-semibold text-primary transition hover:bg-primary/10"
            >
              เข้าสู่ระบบ
            </Link>
          </div>
        </div>
        <div className="flex-1">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-primary/10">
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80"
              alt="Students learning"
              className="w-full rounded-2xl object-cover"
            />
            <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm text-slate-500">
              <div>
                <p className="text-2xl font-bold text-primary">300+</p>
                <p>ข้อสอบฝึกฝน</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">15</p>
                <p>หน่วยวิชา</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-success">100%</p>
                <p>เฉลยละเอียด</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-content px-4 py-16">
        <h2 className="text-center text-3xl font-semibold text-slate-900">ทุกอย่างที่ต้องการในการเตรียมสอบ</h2>
        <p className="mt-3 text-center text-lg text-slate-600">
          พัฒนาขึ้นตามโครงสร้างวิชาจริงของ มสธ. พร้อมฟีเจอร์ครบครันสำหรับนักศึกษา
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <feature.icon className="h-10 w-10 text-primary" />
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="analytics" className="bg-white py-16">
        <div className="mx-auto max-w-content px-4">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-slate-900">วิเคราะห์ผลแบบเรียลไทม์</h2>
              <p className="text-slate-600">
                แสดงคะแนนเฉลี่ยและแนวโน้มความก้าวหน้าของคุณในแต่ละหน่วย พร้อมคำแนะนำการทบทวนแบบจัดลำดับความสำคัญ
              </p>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>• กราฟความก้าวหน้ารายหน่วย</li>
                <li>• วิเคราะห์จุดอ่อนและเวลาที่ใช้ต่อข้อ</li>
                <li>• เปรียบเทียบกับการทำข้อสอบครั้งก่อน</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                alt="Analytics"
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
