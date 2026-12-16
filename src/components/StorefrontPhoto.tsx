import { useState } from 'react';
import { STORE_INFO } from '../data/store';

interface StorefrontPhotoProps {
  src?: string;
  alt?: string;
  className?: string;
  caption?: string;
  aspectClass?: string;
  objectPositionClass?: string;
  priority?: boolean;
}

export function StorefrontPhoto({
  src = STORE_INFO.storefrontImage,
  alt = `${STORE_INFO.name} storefront in Pithampur with owner ${STORE_INFO.owner}`,
  className = '',
  caption,
  aspectClass = 'aspect-[4/5]',
  objectPositionClass = 'object-center',
  priority = false,
}: StorefrontPhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group relative ${className}`}>
      <div
        className={`relative overflow-hidden border border-[#DEDAD1] bg-[#F3F0E8] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#DEDAD1] pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#77746E]">
                Storefront Photograph
              </span>
              <span className="font-mono text-[11px] text-[#C9232B]">
                Pithampur, MP
              </span>
            </div>
            <div className="my-auto py-8">
              <p className="font-serif text-2xl leading-snug text-[#20201E] sm:text-3xl">
                {STORE_INFO.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#77746E]">
                Photograph unavailable.
              </p>
            </div>
            <div className="border-t border-[#DEDAD1] pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#77746E]">
              Owner: {STORE_INFO.owner}
            </div>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-3 flex items-center justify-between gap-4 border-b border-[#DEDAD1]/70 pb-2.5 text-xs text-[#77746E]">
          <span>{caption}</span>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#20201E]">
            Pithampur
          </span>
        </figcaption>
      )}
    </figure>
  );
}
