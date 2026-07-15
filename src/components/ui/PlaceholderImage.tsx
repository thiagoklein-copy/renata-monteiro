"use client";

import { useState } from "react";

type PlaceholderImageProps = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
};

export function PlaceholderImage({
  src,
  alt,
  className = "",
  priority = false,
}: PlaceholderImageProps) {
  const [ready, setReady] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EFE6D8] ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={(e) => {
          const { naturalWidth, naturalHeight } = e.currentTarget;
          if (naturalWidth > 32 && naturalHeight > 32) {
            setReady(true);
          }
        }}
        className={`absolute inset-0 h-full w-full object-cover ${
          ready ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {!ready ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[#EFE6D8]">
          <span className="px-4 text-center font-serif text-sm italic text-[#6B5C52]/80">
            Foto em breve
          </span>
        </div>
      ) : null}
    </div>
  );
}
