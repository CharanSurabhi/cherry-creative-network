"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  icon?: ReactNode;
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  icon,
  className,
  href,
  ...props
}: ButtonProps) {
  const classes = clsx(
    "group inline-flex items-center justify-center gap-2",
    "rounded-2xl px-6 py-3",
    "font-semibold",
    "transition-all duration-300",
    "hover:scale-105",
    "active:scale-95",
    "disabled:pointer-events-none disabled:opacity-50",
    {
      "bg-red-600 text-white shadow-lg shadow-red-600/20 hover:bg-red-500":
        variant === "primary",

      "border border-white/10 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20":
        variant === "secondary",

      "border border-red-600 text-red-500 hover:bg-red-600 hover:text-white":
        variant === "outline",
    },
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}

        {icon && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}

      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
}