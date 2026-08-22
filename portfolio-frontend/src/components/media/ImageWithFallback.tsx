import { useState, type CSSProperties } from "react";

export function ImageWithFallback({
  src,
  alt,
  fallbackLabel,
  className,
  style,
}: {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  style?: CSSProperties;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex items-center justify-center bg-base-surface border border-base-muted/30 text-base-muted text-xs uppercase tracking-wide ${className ?? ""}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setErrored(true)}
    />
  );
}