import clsx from "clsx";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  center = false,
  className,
}: SectionTitleProps) {
  return (
    <div
      className={clsx(
        "mb-14",
        center ? "text-center" : "text-left",
        className
      )}
    >
      {subtitle && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
          {subtitle}
        </p>
      )}

      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
        {title}
      </h2>
    </div>
  );
}