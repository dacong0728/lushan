import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  imgClassName = 'object-cover',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  const showFallback = !src || hasError;

  return (
    <figure className="group h-full w-full">
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#EAE7DF] ${aspectClass}`}
      >
        {showFallback ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAE7DF] via-[#DFDBD1] to-[#D4CFC3] p-8 text-center">
            <Mountain className="mb-3 h-7 w-7 text-[#5A5852]" strokeWidth={1.5} />
            <p className="font-serif text-lg font-medium text-[#2A2C29] text-balance">
              {alt}
            </p>
            {caption && (
              <p className="mt-1.5 max-w-xs text-xs text-[#6B6963]">
                {caption}
              </p>
            )}
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${imgClassName}`}
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#6B6963]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
