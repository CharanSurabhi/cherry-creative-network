import clsx from "clsx";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  center?: boolean;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  description,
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

      <h2 className="text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}