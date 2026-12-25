import { Head } from '@/components/admin/common';
import { StoryManager } from '@/components/admin/StoryManager';
import { getStories } from '@/lib/db';
import { requirePage } from '@/lib/panel';

export default async function StoriesAdmin() {
  await requirePage('stories');
  const stories = await getStories();
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  return (<><Head title="استوری" sub="هر استوری ۲۴ ساعت بالای صفحه‌ی اول دیده می‌شود" /><StoryManager stories={stories} now={now} /></>);
}
