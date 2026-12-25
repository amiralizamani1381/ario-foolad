import { Logo } from '@/components/Logo';

const ERRORS: Record<string, string> = { '1': 'نام کاربری یا رمز درست نیست.', wait: 'تلاش‌ها زیاد شد. ۱۵ دقیقه‌ی دیگر دوباره امتحان کنید.' };

export default async function Login({ searchParams }: PageProps<'/admin/login'>) {
  const error = ERRORS[String((await searchParams).error)];
  return (
    <main className="login">
      <form method="post" action="/api/admin/login" className="card flex w-full max-w-[380px] flex-col gap-4 !p-[30px]">
        <div className="flex flex-col items-center gap-2.5"><Logo width={92} /><h1 className="text-[22px] font-extrabold">ورود به پنل مدیریت</h1></div>
        <label className="f">نام کاربری<input className="in" name="username" autoComplete="username" dir="ltr" required /></label>
        <label className="f">رمز عبور<input className="in" name="password" type="password" autoComplete="current-password" dir="ltr" required /><small>رمز را فراموش کرده‌اید؟ از مدیرعامل بخواهید رمز تازه بدهد.</small></label>
        {error && <p role="alert" className="text-[13px] text-[#FF8F80]">{error}</p>}
        <button type="submit" className="b p">ورود</button>
      </form>
    </main>
  );
}
