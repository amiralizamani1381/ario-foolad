import { Icon } from '@/components/Icon';
import { getSettings } from '@/lib/content';
import { faDigits, phoneHref } from '@/lib/utils';

export async function Footer() {
  const s = await getSettings();
  const phones = [s.phone1, s.phone2].filter(Boolean).map((p) => ({ label: faDigits(p), href: phoneHref(p) }));
  const email = <a href={`mailto:${s.email}`} dir="ltr">{s.email}</a>;
  return (
    <footer id="contact" className="foot relative border-t border-(--line)" style={{ background: 'radial-gradient(60% 130% at 50% 118%,rgba(210,64,26,.2),transparent 70%),#0A0B0E' }} aria-label="اطلاعات تماس">
      {/* دسکتاپ: یک ردیف */}
      <div className="flex flex-wrap items-center justify-center gap-11 px-[72px] pt-5 pb-4 text-[13px] m:hidden">
        <address className="flex items-center gap-2 not-italic"><Icon name="pin" size={16} className="text-(--primary)" />{s.address}</address>
        <span className="flex items-center gap-2"><Icon name="phone" size={16} className="text-(--primary)" /><span className="flex gap-3.5">{phones.map((p) => <a key={p.href} href={p.href} dir="ltr">{p.label}</a>)}</span></span>
        <span className="flex items-center gap-2"><Icon name="mail" size={16} className="text-(--primary)" />{email}</span>
      </div>
      {/* موبایل: نشانی در یک خط، زیرش دکمه‌ها */}
      <div className="hidden flex-col items-center gap-3 px-2.5 pt-5 pb-4 text-center m:flex">
        <address className="flex max-w-full items-center gap-1.5 rounded-full bg-white/4 px-3 py-1.5 text-[clamp(9px,2.6vw,11.5px)] whitespace-nowrap text-(--muted) not-italic"><Icon name="pin" size={13} className="text-(--primary-hover)" />{s.address}</address>
        <div className="flex flex-wrap justify-center gap-1.5">
          {phones.map((p) => <a key={p.href} href={p.href} className="fpill"><span dir="ltr">{p.label}</span><Icon name="phone" size={13} className="text-(--primary-hover)" /></a>)}
          <span className="fpill">{email}<Icon name="mail" size={13} className="text-(--primary-hover)" /></span>
        </div>
      </div>
      <div dir="ltr" className="flex flex-wrap justify-center gap-2.5 bg-white/[.025] px-4 pt-2 pb-2.5 text-[11px] tracking-wide text-[#8E949D] m:text-xs m:tracking-normal">
        <span>© 2026 ArioFoolad. All rights reserved.</span><span aria-hidden="true" className="text-(--primary)">•</span><span>Artaz.io</span>
      </div>
    </footer>
  );
}
