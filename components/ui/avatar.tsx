import Image from "next/image";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";
import { avatarImageUrl, getInitials, resolveAvatarUrl } from "@/lib/images";

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-xl",
} as const;

const sizePixels = {
  sm: 32,
  md: 40,
  lg: 64,
  xl: 96,
} as const;

export function Avatar({
  name,
  src,
  kind = "person",
  size = "md",
  className,
}: {
  name: string;
  src?: string | null;
  kind?: "person" | "company";
  size?: keyof typeof sizeClasses;
  className?: string;
}) {
  const imageUrl = resolveAvatarUrl(name, src, kind);
  const px = sizePixels[size];

  return (
    <AvatarPrimitive.Root
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full bg-pa-surface-0",
        sizeClasses[size],
        className
      )}
    >
      <AvatarPrimitive.Image asChild src={imageUrl}>
        <Image
          src={imageUrl}
          alt={name}
          width={px}
          height={px}
          className="aspect-square h-full w-full object-cover"
          unoptimized
        />
      </AvatarPrimitive.Image>
      <AvatarPrimitive.Fallback
        className="flex h-full w-full items-center justify-center rounded-full bg-pa-accent-muted font-medium text-pa-accent"
        delayMs={0}
      >
        {getInitials(name)}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}

export { avatarImageUrl, resolveAvatarUrl };
