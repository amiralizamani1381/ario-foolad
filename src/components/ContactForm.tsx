'use client';


// فعلاً برنامه‌ی ایمیل کاربر با متن آماده باز می‌شود
export function ContactForm({ email }: { email: string }) {
  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `نام: ${data.get('name')}\nشماره تماس: ${data.get('phone')}\n\n${data.get('message')}`;
    location.href = `mailto:${email}?subject=${encodeURIComponent(`پیام از سایت - ${data.get('name')}`)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form onSubmit={send} className="flex flex-col gap-3.5 rounded-3xl border border-(--line) bg-(--surface) p-8 m:p-4">
      <h2 className="text-2xl font-extrabold m:text-lg">ارسال پیام</h2>
      <div className="grid grid-cols-2 gap-3.5 m:grid-cols-1">
        <label className="flex flex-col gap-1.5 text-[12.5px] font-bold">نام و نام خانوادگی<input name="name" autoComplete="name" required className="in-field" /></label>
        <label className="flex flex-col gap-1.5 text-[12.5px] font-bold">شماره تماس<input name="phone" type="tel" autoComplete="tel" dir="ltr" required className="in-field" /></label>
      </div>
      <label className="flex flex-col gap-1.5 text-[12.5px] font-bold">پیام شما<textarea name="message" rows={5} required className="in-field resize-y" /></label>
      <button type="submit" className="btn primary">ارسال پیام</button>
    </form>
  );
}
