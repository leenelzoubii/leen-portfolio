import Image from "next/image";
import { profileImage, profileImageAlt } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Graduation portrait. The source is a 2:3 portrait, so the container decides
 * the crop via object-position.
 */
export function ProfilePhoto({
  className,
  sizes = "(min-width: 1024px) 320px, 60vw",
  priority = false,
  position = "50% 22%",
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <Image
      src={profileImage}
      alt={profileImageAlt}
      width={853}
      height={1280}
      sizes={sizes}
      priority={priority}
      className={cn("h-full w-full object-cover", className)}
      style={{ objectPosition: position }}
    />
  );
}
