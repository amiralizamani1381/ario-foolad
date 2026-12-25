import { getStories } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json(await getStories(), { headers: { 'Cache-Control': 'no-store' } });
}
