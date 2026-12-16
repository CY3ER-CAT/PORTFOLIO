import Image from "next/image";
import { cn } from "@/utils";

/**
 * Still of the CY3ER-CAT hologram (captured from the CyberCat AI desktop app).
 * Used as the no-WebGL / reduced-3D fallback for the 3D scenes.
 */
export function CatIllustration({ className, title = "CY3ER-CAT hologram cat" }: { className?: string; title?: string }) {
  return (
    <Image
      src="/brand/holo-cat.webp"
      alt={title}
      width={720}
      height={660}
      sizes="(min-width: 1024px) 560px, 90vw"
      className={cn("h-auto w-full", className)}
      aria-hidden={title === "" ? true : undefined}
    />
  );
}
