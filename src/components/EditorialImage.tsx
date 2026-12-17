import { useEffect, useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTone?: string;
  fallbackLabel?: string;
  priority?: boolean;
  grade?: 'default' | 'rich' | 'none';
}

const RETRY_DELAYS_MS = [1200, 2800, 5000];

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTone = 'from-[#E6E0D7] via-[#D8CFC3] to-[#C8BEB1]',
  fallbackLabel,
  priority = false,
  grade = 'default',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setFailed(false);
    setRetryCount(0);
  }, [src]);

  const gradeClass =
    grade === 'default'
      ? 'editorial-grade'
      : grade === 'rich'
        ? 'editorial-grade-rich'
        : '';

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        onClick={() => {
          setFailed(false);
          setRetryCount((c) => c + 1);
        }}
        className={`relative overflow-hidden bg-gradient-to-br ${fallbackTone} linen-weave flex items-end p-5 cursor-pointer ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.32),transparent_60%)]" />
        <div className="relative z-10 border-t border-[#1A1918]/15 pt-2.5 w-full">
          <span className="block font-serif italic text-sm text-[#1A1918]/75">
            {fallbackLabel || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      key={`${src}-${retryCount}`}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => {
        if (retryCount < RETRY_DELAYS_MS.length) {
          const delay = RETRY_DELAYS_MS[retryCount];
          window.setTimeout(() => setRetryCount((c) => c + 1), delay);
        } else {
          setFailed(true);
        }
      }}
      className={`${className} ${gradeClass}`}
    />
  );
}
