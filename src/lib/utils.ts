export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

const MONTHS = 'فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند'.split(' ');
export const faDigits = (value: string | number) => String(value).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
export const faDate = ([year, month, day]: [number, number, number]) => faDigits(`${day} ${MONTHS[month - 1]} ${year}`);
export const money = (value: number) => faDigits(value.toLocaleString('en-US', { maximumFractionDigits: 2 })).replace(/,/g, '٬').replace('.', '٫');

// تاریخ شمسی امروز
export function todayJalali(): [number, number, number] {
  const parts = new Intl.DateTimeFormat('en-US-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'Asia/Tehran' }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value.replace(/\D/g, '') || 0);
  return [get('year'), get('month'), get('day')];
}

export const phoneHref = (phone: string) => `tel:${phone.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[^0-9+]/g, '')}`;

// آدرس خوانا برای لینک؛ فقط حروف لاتین، عدد و خط‌تیره (متن فارسی حذف می‌شود)
export const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
