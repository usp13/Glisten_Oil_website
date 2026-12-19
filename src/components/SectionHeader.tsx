import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, description, align = "left", action }: SectionHeaderProps) {
  if (align === "center") {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6324] mb-2.5 sm:mb-3">{eyebrow}</p>
        <h2 className="font-display text-[32px] sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1F1A15] leading-[1.1]">
          {title}
        </h2>
        {description && <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15px] leading-relaxed text-[#665B50]">{description}</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6324] mb-2.5 sm:mb-3">{eyebrow}</p>
        <h2 className="font-display text-[32px] sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1F1A15] leading-[1.1]">
          {title}
        </h2>
        {description && <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15px] leading-relaxed text-[#665B50]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-white border-b border-[#E7DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-11 sm:py-16 lg:py-24">
        <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#9A6324] mb-3 sm:mb-4">{eyebrow}</p>
        <h1 className="font-display text-[36px] sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#1F1A15] leading-[1.06] max-w-4xl">
          {title}
        </h1>
        <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] leading-relaxed text-[#665B50] max-w-2xl">{description}</p>
        {children && <div className="mt-7 sm:mt-8">{children}</div>}
      </div>
    </section>
  );
}
