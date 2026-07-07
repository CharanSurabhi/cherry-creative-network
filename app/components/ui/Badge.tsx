import { ReactNode } from "react";
import clsx from "clsx";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center",
        "rounded-full",
        "border border-red-500/30",
        "bg-red-500/10",
        "px-4 py-2",
        "text-xs md:text-sm",
        "font-semibold",
        "tracking-wider",
        "uppercase",
        "text-red-400",
        "backdrop-blur-md",
        className
      )}
    >
      {children}
    </span>
  );
}