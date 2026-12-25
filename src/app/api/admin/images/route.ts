import { fail, readImage } from '@/lib/api';
import { addImage } from '@/lib/db';
import { can, currentUser } from '@/lib/users';

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user || !(can(user, 'articles') || can(user, 'products'))) return fail('دسترسی ندارید.', 403);
  const file = await readImage((await request.formData()).get('image'));
  if (typeof file === 'string') return fail(file);
  return Response.json({ url: `/api/images/${await addImage(file)}` });
}
