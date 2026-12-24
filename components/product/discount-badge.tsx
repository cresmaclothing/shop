import { cn } from "cn";
import type { ComponentProps } from "react";

interface DiscountBadgeProps extends ComponentProps<"span"> {
  percent: number;
}

export function DiscountBadge({ percent, className, ...props }: DiscountBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium tracking-wide tabular-nums bg-[#eee9df] text-[#756653]",
        className,
      )}
      {...props}
    >
      {percent}% OFF
    </span>
  );
}
