'use client';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/Icon';
import { STORY_HOURS, type Story } from '@/lib/types';
import { cn } from '@/lib/utils';

const image = (id: number) => `/api/stories/${id}/image`;

/** نوار استوری بالای صفحه‌ی اصلی؛ بدون استوری چیزی نشان داده نمی‌شود */
export function Stories({ initial }: { initial: Story[] }) {
  const [stories, setStories] = useState<Story[]>(initial);
  const [index, setIndex] = useState<number | null>(null);

  // همیشه تازه از سرور خوانده می‌شود تا استوریِ منقضی یا حذف‌شده نماند
  useEffect(() => {
    fetch('/api/stories', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list: Story[]) => setStories(list.filter((s) => s.createdAt > Date.now() - STORY_HOURS * 3600_000)))
      .catch(() => {});
  }, []);

  const story = index === null ? null : stories[index];
  const go = (next: number) => setIndex(next >= 0 && next < stories.length ? next : null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIndex(null); };
    document.documentElement.classList.add('lock');
    addEventListener('keydown', onKey);
    return () => { document.documentElement.classList.remove('lock'); removeEventListener('keydown', onKey); };
  }, [index]);

  if (!stories.length) return null;
  return (
    <>
      <div className="stories" aria-label="استوری‌ها">
        {stories.map((s, i) => (
          <button key={s.id} type="button" onClick={() => setIndex(i)} aria-label={`دیدن استوری ${i + 1}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image(s.id)} alt="" width={68} height={68} loading="lazy" fetchPriority="low" decoding="async" />
          </button>
        ))}
      </div>
      {story && index !== null && (
        <div className="viewer" role="dialog" aria-modal="true" aria-label="استوری">
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image(story.id)} alt="استوری آریو فولاد" />
            <div className="bars">
              {stories.map((s, i) => <i key={s.id}><b className={cn(i < index && 'done', i === index && 'run')} onAnimationEnd={() => go(index + 1)} /></i>)}
            </div>
            <button type="button" className="absolute inset-y-16 right-0 w-1/3" aria-label="استوری قبلی" onClick={() => go(Math.max(index - 1, 0))} />
            <button type="button" className="absolute inset-y-16 left-0 w-2/3" aria-label="استوری بعدی" onClick={() => go(index + 1)} />
            <button type="button" className="absolute top-6 left-3 flex size-9 items-center justify-center rounded-full bg-black/50 text-white" aria-label="بستن" onClick={() => setIndex(null)}><Icon name="close" /></button>
            {story.buttonText && story.buttonLink && (
              <a href={story.buttonLink} className="btn primary absolute inset-x-6 bottom-6" {...(story.buttonLink.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{story.buttonText}</a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
