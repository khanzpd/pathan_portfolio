"use client";

import { useEffect, useRef, useState } from "react";

type PhotoProps = {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
};

export function Photo({ src, fallback, alt, className }: PhotoProps) {
  const photoRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  const frame = `${className ?? ""} absolute inset-0 h-full w-full object-cover transition-opacity duration-700`;

  useEffect(() => {
    const photo = photoRef.current;
    if (photo?.complete && photo.naturalWidth > 0) {
      setReady(true);
    }
  }, [src]);

  return (
    <>
      {/* Real photos are dropped into /public and may not exist yet. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback}
        alt={ready ? "" : alt}
        aria-hidden={ready}
        draggable={false}
        className={`${frame} ${ready ? "opacity-0" : "opacity-100"}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={photoRef}
        src={src}
        alt={ready ? alt : ""}
        draggable={false}
        decoding="async"
        onLoad={(event) => {
          if (event.currentTarget.naturalWidth > 0) setReady(true);
        }}
        onError={() => setReady(false)}
        className={`${frame} ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
