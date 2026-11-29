import type { CSSProperties } from "react";

/* eslint-disable @next/next/no-img-element */

export type Crop = { left: number; top: number; width: number; height: number };

/**
 * An image shown through a clipping box, positioned the way Figma crops image fills
 * (all crop values are percentages of the box). Without a crop the image covers the box.
 */
export default function CropImg({
  src,
  alt = "",
  crop,
  className = "",
  style,
}: {
  src: string;
  alt?: string;
  crop?: Crop;
  className?: string;
  style?: CSSProperties;
}) {
  // Only default to `relative` when the caller hasn't positioned the box (Tailwind would let it win over `absolute`).
  const position = /\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative";
  return (
    <div className={`${position} overflow-hidden ${className}`} style={style}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="absolute max-w-none select-none"
        style={
          crop
            ? { left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%`, height: `${crop.height}%` }
            : { inset: 0, width: "100%", height: "100%", objectFit: "cover" }
        }
      />
    </div>
  );
}
