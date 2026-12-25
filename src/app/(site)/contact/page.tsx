import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Icon, type IconName } from '@/components/Icon';
import { PageHead } from '@/components/PageHead';
import { getSettings } from '@/lib/content';
import { faDigits, phoneHref } from '@/lib/utils';

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: 'ارتباط با ما', description: `نشانی: ${s.address}. تلفن: ${faDigits(s.phone1)}.`, alternates: { canonical: '/contact' } };
}

function Card({ icon, label, children }: { icon: IconName; label: string; children: React.ReactNode }) {
  return (
    <div className="more flex items-center gap-3.5 rounded-[18px] border border-(--line) p-5 m:p-3">
      <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-[rgba(210,64,26,.16)] text-(--primary-hover)"><Icon name={icon} size={19} /></span>
      <span className="flex min-w-0 flex-col"><span className="text-xs text-(--muted)">{label}</span>{children}</span>
    </div>
  );
}

export default async function Contact() {
  const s = await getSettings();
  return (
    <>
      <PageHead title="ارتباط با ما" crumbs={[{ label: 'ارتباط با ما' }]} />
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-start gap-10 px-[72px] pt-14 pb-24 m:grid-cols-1 m:gap-[18px] m:px-4 m:pt-5 m:pb-9">
        <div className="flex flex-col gap-3">
          <Card icon="pin" label="نشانی"><address className="text-[15px] leading-loose font-semibold not-italic m:text-[12.5px]">{s.address}</address></Card>
          <Card icon="phone" label="تلفن"><span className="flex flex-wrap gap-x-[18px]">{[s.phone1, s.phone2].filter(Boolean).map((p) => <a key={p} href={phoneHref(p)} dir="ltr" className="text-[19px] font-extrabold m:text-[15px]">{faDigits(p)}</a>)}</span></Card>
          <Card icon="mail" label="ایمیل"><a href={`mailto:${s.email}`} dir="ltr" className="text-[13px] font-bold [overflow-wrap:anywhere]">{s.email}</a></Card>
        </div>
        <ContactForm email={s.email} />
      </div>
    </>
  );
}
