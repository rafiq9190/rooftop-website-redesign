import Image, { type ImageProps } from "next/image";
import type { ImageRef } from "@/lib/data/types";

type Props = Omit<ImageProps, "src" | "alt" | "width" | "height"> & { image: ImageRef; fill?: boolean };

/** Wraps next/image. SVG placeholders skip optimisation; real photos get AVIF/WebP + srcset. */
export function SiteImage({ image, fill, ...rest }: Props) {
  const isSvg = image.src.endsWith(".svg");
  if (fill) {
    return <Image src={image.src} alt={image.alt} fill unoptimized={isSvg} {...rest} />;
  }
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized={isSvg} {...rest} />;
}
