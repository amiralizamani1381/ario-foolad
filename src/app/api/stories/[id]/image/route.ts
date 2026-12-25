import { getStoryImage } from '@/lib/db';

export async function GET(_request: Request, { params }: RouteContext<'/api/stories/[id]/image'>) {
  const id = Number((await params).id);
  const file = Number.isSafeInteger(id) ? await getStoryImage(id) : null;
  if (!file) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(file.image), { headers: { 'Content-Type': file.mime, 'Cache-Control': 'public, max-age=300', 'X-Content-Type-Options': 'nosniff' } });
}
