import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../store/auth-context';
import { LoginPayload } from '../types/auth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginPayload>({
    defaultValues: { rememberMe: true }
  });

  const onSubmit = async (values: LoginPayload) => {
    await login(values);
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <h2 className="text-center text-2xl font-semibold text-slate-900">เข้าสู่ระบบ</h2>
        <p className="mt-2 text-center text-sm text-slate-500">
          เข้าสู่ระบบเพื่อเข้าถึงแดชบอร์ดและข้อสอบฝึกฝน
        </p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="text-sm font-medium text-slate-700">อีเมล มสธ.</label>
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
              placeholder="รหัสผ่านของคุณ"
              {...register('password', { required: 'กรุณากรอกรหัสผ่าน' })}
            />
            {errors.password && <p className="mt-1 text-xs text-danger">{errors.password.message}</p>}
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300" {...register('rememberMe')} />
              จดจำการเข้าสู่ระบบ
            </label>
            <button type="button" className="text-primary hover:underline">
              ลืมรหัสผ่าน?
            </button>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          ยังไม่มีบัญชี?{' '}
          <Link to="/register" className="text-primary hover:underline">
            สมัครสมาชิกฟรี
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
