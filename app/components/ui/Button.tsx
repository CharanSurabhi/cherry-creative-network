"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  icon?: ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  icon,
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20",

    secondary:
      "bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl border border-white/10",

    outline:
      "border border-red-600 text-red-500 hover:bg-red-600 hover:text-white",
  };

  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2",
        "rounded-2xl px-6 py-3",
        "font-semibold",
        "transition-all duration-300",
        "hover:scale-105",
        "active:scale-95",
        "disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}

      {icon && (
        <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
}