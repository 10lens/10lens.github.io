import Image from "next/image";
import { asset } from "@/lib/asset";

type FrameProps = {
  src: string;
  alt: string;
  ratio?: string;
  parallax?: number;
  reveal?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
  innerClassName?: string;
  quality?: number;
  /** 可选：object-fit: cover 时的焦点位置，例如 "50% 27%" */
  objectPosition?: string;
};

export default function Frame({
  src,
  alt,
  ratio,
  parallax,
  reveal = false,
  sizes = "100vw",
  priority = false,
  className,
  innerClassName,
  quality = 86,
  objectPosition,
}: FrameProps) {
  return (
    <div
      className={`frame${className ? ` ${className}` : ""}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-reveal={reveal ? "mask" : undefined}
    >
      <div
        className={`frame-inner${innerClassName ? ` ${innerClassName}` : ""}`}
        data-parallax={parallax ? String(parallax) : undefined}
      >
        <Image
          src={asset(src)}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          style={objectPosition ? { objectPosition } : undefined}
        />
      </div>
    </div>
  );
}
