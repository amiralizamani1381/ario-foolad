/** عکس‌های اصلی سایت سه اندازه دارند؛ عکس آپلودی پنل یک نشانی دارد */
export const imageSrc = (image: string, size: 'desktop' | 'tablet' | 'mobile') => (image.startsWith('/') ? image : `/images/${image}-${size}.webp`);
