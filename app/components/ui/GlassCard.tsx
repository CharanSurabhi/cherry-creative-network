import { ReactNode } from "react";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden",
        "rounded-[28px]",
        "border border-white/10",
        "bg-white/5",
        "backdrop-blur-xl",
        "shadow-2xl shadow-black/30",
        "transition-all duration-500",
        "hover:border-red-500/40",
        "hover:bg-white/10",
        "hover:-translate-y-1",
        className
      )}
    >
      {/* Top Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}