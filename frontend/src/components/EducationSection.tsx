import React from "react";
import { SectionHeader } from "./SectionHeader";
import { EDUCATION } from "../data/portfolioContent";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="border-t border-white/[0.06] py-24 md:py-32"
      data-reveal
    >
      <div className="container-shell">
        <SectionHeader
          index="05"
          label="Education"
          title="Academic background."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <article
              key={edu.id}
              className={`surface-card surface-card-hover flex flex-col rounded-2xl p-6 sm:p-7 ${
                idx === 0 ? "lg:col-span-3" : "lg:col-span-3 xl:col-span-1"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <GraduationCap className="size-5" />
                  </div>
                  <div>
                    <h3
                      className={`font-semibold tracking-tight text-zinc-100 ${
                        idx === 0 ? "text-lg sm:text-xl" : "text-base"
                      }`}
                    >
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-400">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200">
                  {edu.meta}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-zinc-500" />
                  {edu.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-zinc-500" />
                  {edu.location}
                </span>
              </div>

              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="mt-5 grid gap-2 border-t border-white/[0.06] pt-5 sm:grid-cols-3">
                  {edu.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-xs leading-5 text-zinc-400"
                    >
                      <span className="mr-2 text-blue-400" aria-hidden="true">
                        •
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
