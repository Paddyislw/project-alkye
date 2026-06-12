import { cn } from "@/lib/utils";

/** Animated placeholder block. Set width/height via className. */
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md",
        className,
      )}
      {...props}
    />
  );
}
