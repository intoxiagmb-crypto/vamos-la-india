"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** Keep the journal layout intact when a CMS photo is missing or expires. */
export default function TravelImage({ src, alt, onError, ...props }: ImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps["src"] | null>(null);
  const failed = failedSource === src;
  return (
    <Image
      {...props}
      src={failed || !src ? "/images/travel-placeholder.svg" : src}
      alt={alt}
      unoptimized={failed || props.unoptimized}
      onError={(event) => {
        if (!failed) setFailedSource(src);
        onError?.(event);
      }}
    />
  );
}
