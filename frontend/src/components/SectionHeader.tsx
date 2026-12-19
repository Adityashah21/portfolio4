import React from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  title,
  subtitle,
}) => {
  return (
    <div className="mb-12 md:mb-16 max-w-2xl">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-blue-400">
        <span className="text-zinc-500">{index}</span>
        <span className="h-px w-6 bg-blue-500/40" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-7 text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
};
