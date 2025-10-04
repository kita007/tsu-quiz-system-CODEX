import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../store/auth-context';
import { RegisterPayload } from '../types/auth';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<RegisterPayload & { confirmPassword: string }>();

  const passwordValue = watch('password');

  const onSubmit = async (values: RegisterPayload & { confirmPassword: string }) => {
    await registerUser(values);
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900">สร้างบัญชีใหม่</h2>
            <p className="mt-3 text-sm text-slate-500">
              เข้าถึงข้อสอบ 300+ ข้อ พร้อมระบบวิเคราะห์จุดอ่อนและกราฟความก้าวหน้าที่ละเอียดครบถ้วน
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li>• แดชบอร์ดส่วนตัวพร้อมสถิติสำคัญ</li>
              <li>• ทำข้อสอบสุ่มพร้อมเฉลยแบบละเอียด</li>
              <li>• เปรียบเทียบผลกับครั้งก่อนและแนะนำหน่วยที่ต้องทบทวน</li>
            </ul>
          </div>
          <div>
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-700">ชื่อ</label>
                  <input
                    className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                    placeholder="ชื่อจริง"
                    {...register('firstName', { required: 'กรุณากรอกชื่อ' })}
                  />
                  {errors.firstName && <p className="mt-1 text-xs text-danger">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">นามสกุล</label>
                  <input
                    className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                    placeholder="นามสกุล"
                    {...register('lastName', { required: 'กรุณากรอกนามสกุล' })}
                  />
                  {errors.lastName && <p className="mt-1 text-xs text-danger">{errors.lastName.message}</p>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">อีเมล</label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                  placeholder="student@stou.ac.th"
                  {...register('email', { required: 'กรุณากรอกอีเมล' })}
                />
                {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">รหัสผ่าน</label>
                <input
                  type="password"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                  placeholder="อย่างน้อย 8 ตัวอักษร มีตัวใหญ่ ตัวเล็ก และตัวเลข"
                  {...register('password', {
                    required: 'กรุณากรอกรหัสผ่าน',
                    minLength: { value: 8, message: 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร' },
                    validate: (value) =>
                      /(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/.test(value) ||
                      'ต้องมีตัวพิมพ์ใหญ่ ตัวพิมพ์เล็ก และตัวเลข'
                  })}
                />
                {errors.password && <p className="mt-1 text-xs text-danger">{errors.password.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">ยืนยันรหัสผ่าน</label>
                <input
                  type="password"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                  placeholder="กรอกรหัสผ่านอีกครั้ง"
                  {...register('confirmPassword', {
                    required: 'กรุณายืนยันรหัสผ่าน',
                    validate: (value) => value === passwordValue || 'รหัสผ่านไม่ตรงกัน'
                  })}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-danger">{errors.confirmPassword.message}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'กำลังสมัครสมาชิก...' : 'สร้างบัญชีใหม่'}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500">
              มีบัญชีอยู่แล้ว?{' '}
              <Link to="/login" className="text-primary hover:underline">
                เข้าสู่ระบบ
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
