import { IranMap } from '@/components/IranMap';
import { RingButton } from '@/components/ui/buttons';

const ITEMS = [
  { id: 'domestic', title: 'بازرگانی داخلی', domestic: true, label: 'نقشه‌ی شبکه‌ی توزیع داخلی روی نقشه‌ی ایران' },
  { id: 'foreign', title: 'بازرگانی خارجی', domestic: false, label: 'نقشه‌ی ایران با مسیرهای صادرات به بیرون' },
];

export function TradeSection() {
  return (
    <section className="border-t border-(--line) px-[72px] py-14 m:px-4 m:py-8">
      <div className="grid grid-cols-2 gap-6 m:grid-cols-1 m:gap-3">
        {ITEMS.map((item) => (
          <div key={item.id} className="trade flex items-center gap-8 rounded-[20px] border border-(--line) p-[18px] m:gap-3 m:p-2.5">
            <div className="map w-[min(270px,17vw)] min-w-[120px] m:w-[150px]"><IranMap domestic={item.domestic} label={item.label} id={`map-${item.id}`} /></div>
            <div className="flex flex-col items-start gap-5 m:gap-2.5">
              <h3 className="text-2xl font-extrabold m:text-base">{item.title}</h3>
              <RingButton href={`/trade?tab=${item.id}`}>ادامه مطلب</RingButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
