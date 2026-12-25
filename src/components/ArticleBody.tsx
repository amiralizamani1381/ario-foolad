/** متن مقاله: خط «## » تیتر است و «[عکس:نشانی]» عکس داخل متن */
export function ArticleBody({ body }: { body: string }) {
  return (
    <div className="body text-[17px] m:text-sm">
      {body.split('\n').map((line) => line.trim()).filter(Boolean).map((line, i) => {
        const image = /^\[عکس:(\/api\/images\/\d+)\]$/.exec(line);
        if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>;
        // eslint-disable-next-line @next/next/no-img-element
        if (image) return <img key={i} src={image[1]} alt="" loading="lazy" className="my-5 w-full rounded-2xl border border-(--line)" />;
        return <p key={i}>{line}</p>;
      })}
    </div>
  );
}
