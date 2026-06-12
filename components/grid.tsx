import { cn } from "@/lib/utils";

/**
 * Defaults: 1 col on mobile, 2 on sm, 3 on lg. Override via className.
 */
export function Grid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}
