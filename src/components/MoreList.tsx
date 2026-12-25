'use client';
import { Children, useState } from 'react';

// سه‌تا سه‌تا؛ دکمه فقط وقتی هست که مورد بیشتری باشد
export function MoreList({ children, label, className }: { children: React.ReactNode; label: string; className?: string }) {
  const items = Children.toArray(children);
  const [count, setCount] = useState(3);
  return (
    <>
      <div className={className}>{items.slice(0, count)}</div>
      {items.length > count && (
        <div className="mt-6 flex justify-center"><button type="button" className="btn ghost sm" onClick={() => setCount((c) => c + 3)}>{label}</button></div>
      )}
    </>
  );
}
