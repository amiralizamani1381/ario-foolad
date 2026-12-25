import { Head } from '@/components/admin/common';
import { SettingsForm } from '@/components/admin/TextForms';
import { getSettings } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function SettingsAdmin() {
  await requirePage('settings');
  return (<><Head title="تنظیمات" sub="چیزهایی که در همه‌ی سایت تکرار می‌شوند" /><SettingsForm settings={await getSettings()} /></>);
}
