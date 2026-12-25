import Image from 'next/image';
import Link from 'next/link';
import { imageSrc } from '@/lib/images';
import type { Article } from '@/lib/types';
import { faDate } from '@/lib/utils';

// کارت مقاله: عنوان و تاریخ روی عکس تار، چکیده زیرش
export function NewsCard({ article }: { article: Article }) {
  return (
    <Link href={`/news/${article.slug}`} className="news flex flex-col gap-3">
      <span className="ring">
        <span className="in">
          <Image src={imageSrc(article.image, 'tablet')} alt={article.alt || `تصویر مقاله: ${article.title}`} width={640} height={640} sizes="(max-width:820px) 78vw, 33vw" className="aspect-[4/3] h-auto w-full object-cover" />
          <span className="cover">
            <span className="text-[21px] leading-[1.7] font-extrabold m:text-base">{article.title}</span>
            <span className="border-t-2 border-(--primary) pt-1.5 text-[13px]">{faDate(article.date)}</span>
          </span>
        </span>
      </span>
      <p className="text-[15px] leading-loose text-(--muted) m:line-clamp-2 m:text-[13px]">{article.excerpt}</p>
    </Link>
  );
}
