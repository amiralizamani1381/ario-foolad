import { fail, guarded, readImage, text, validLink } from '@/lib/api';
import { addStory, deleteStory } from '@/lib/db';

export async function POST(request: Request) {
  return guarded('stories', async () => {
    const form = await request.formData();
    const file = await readImage(form.get('image'));
    if (typeof file === 'string') return fail(file);
    const buttonText = text(form.get('buttonText'), 40);
    const buttonLink = text(form.get('buttonLink'), 500);
    if (buttonLink && !validLink(buttonLink)) return fail('لینک باید با https:// یا tel: یا / شروع شود.');
    if (Boolean(buttonText) !== Boolean(buttonLink)) return fail('نوشته و لینک دکمه را با هم پر کنید یا هر دو را خالی بگذارید.');
    await addStory({ ...file, buttonText, buttonLink });
    return Response.json({ ok: true });
  });
}

export async function DELETE(request: Request) {
  return guarded('stories', async () => {
    const id = Number(new URL(request.url).searchParams.get('id'));
    if (!Number.isSafeInteger(id)) return fail('استوری پیدا نشد.');
    await deleteStory(id);
    return Response.json({ ok: true });
  });
}
