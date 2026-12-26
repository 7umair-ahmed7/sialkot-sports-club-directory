import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "h-10 w-10",
  md: "h-11 w-11",
  lg: "h-12 w-12",
};

export function BrandLogo({ size = "md", className, priority = false }) {
  return (
    <span
      data-keep-light=""
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-border/70",
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className
      )}
    >
      <Image
        src={SITE_CONFIG.logoPath}
        alt={`${SITE_CONFIG.name} logo`}
        width={64}
        height={64}
        priority={priority}
        referrerPolicy="no-referrer"
        className="h-full w-full scale-[1.25] object-contain"
      />
    </span>
  );
}
