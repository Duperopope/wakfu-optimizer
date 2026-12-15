"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

// External game illustrations remain optional. A failed request becomes a
// labelled placeholder without retrying another remote URL indefinitely.
export function AssetImage({ src, alt, width = 32, height = 32, className, ...props }: ImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps["src"] | null>(null);
  if (failedSource === src) return <span role="img" aria-label={alt} className={`asset-placeholder ${className || ""}`} style={{ width: Number(width), height: Number(height) }}><span aria-hidden="true">◇</span></span>;
  return <Image {...props} src={src} alt={alt} width={width} height={height} className={className} unoptimized onError={() => setFailedSource(src)} />;
}
