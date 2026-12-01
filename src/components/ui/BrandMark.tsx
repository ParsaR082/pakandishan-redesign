interface BrandMarkProps {
  className?: string;
  alt?: string;
}

export function BrandMark({
  className = 'h-9 sm:h-10 w-auto',
  alt = 'شرکت ماشین‌سازی پاک‌اندیشان',
}: BrandMarkProps) {
  return (
    <img
      src="/assets/pakandishan/logo-official.webp"
      alt={alt}
      width={700}
      height={203}
      loading="eager"
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
}
