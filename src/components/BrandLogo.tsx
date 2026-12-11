import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  /**
   * `auto` (default) swaps by theme.
   * `onDark` forces the white wordmark (dark parts recolored white) regardless of theme.
   */
  variant?: "auto" | "onDark";
  /** Image shown in light mode (defaults to `/light.png`). */
  lightSrc?: string;
  /** Image shown in dark mode / `onDark` (defaults to `/logo-light.png`). */
  darkSrc?: string;
  alt?: string;
};

/** Uploaded files are served as they are (Next's optimizer refuses SVG). */
export const isUploaded = (src: string) => /^(https?:|data:|\/public\/files\/)/.test(src);

/**
 * Light UI: `light.png` · Dark UI: `logo-light.png` (both from `/public`).
 */
export function BrandLogo({
  className,
  width = 200,
  height = 64,
  priority,
  variant = "auto",
  lightSrc,
  darkSrc,
  alt = "Somsuite Technology Solutions LLC",
}: BrandLogoProps) {
  const light = lightSrc || "/light.png";
  const dark = darkSrc || "/logo-light.png";

  if (variant === "onDark") {
    return (
      <Image
        src={dark}
        alt={alt}
        unoptimized={isUploaded(dark)}
        width={width}
        height={height}
        className={className}
        priority={priority}
      />
    );
  }

  return (
    <>
      <Image
        src={light}
        alt={alt}
        unoptimized={isUploaded(light)}
        width={width}
        height={height}
        className={cn("dark:hidden", className)}
        priority={priority}
      />
      <Image
        src={dark}
        alt={alt}
        unoptimized={isUploaded(dark)}
        width={width}
        height={height}
        className={cn("hidden dark:block", className)}
        priority={priority}
      />
    </>
  );
}
