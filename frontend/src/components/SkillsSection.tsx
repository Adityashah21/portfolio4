import React from "react";
import { Skill } from "../types";
import { SectionHeader } from "./SectionHeader";
import { SKILL_CATEGORIES } from "../data/portfolioContent";
import {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  BookOpen,
} from "lucide-react";

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  programming: Code2,
  tools: Wrench,
  fundamentals: BookOpen,
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  // Include any extra skills added dynamically via Admin that aren't already in the hardcoded list
  const existingNames = new Set(
    SKILL_CATEGORIES.flatMap((cat) =>
      cat.skills.map((s) => s.toLowerCase().trim())
    )
  );
  const extraSkills = skills.filter(
    (s) => s.name && !existingNames.has(s.name.toLowerCase().trim())
  );

  return (
    <section
      id="skills"
      className="border-t border-white/[0.06] bg-white/[0.01] py-24 md:py-32"
      data-reveal
    >
      <div className="container-shell">
        <SectionHeader
          index="02"
          label="Technical Skills"
          title="Tools and technologies I work with."
          subtitle="A focused full-stack toolkit spanning modern frontend interfaces, RESTful backend services, relational and document databases, and core computer science fundamentals."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div
                key={category.id}
                className="surface-card surface-card-hover flex flex-col rounded-xl p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="text-base font-medium tracking-tight text-zinc-100">
                    {category.label}
                  </h3>
                </div>
                <p className="mb-5 text-xs leading-5 text-zinc-500">
                  {category.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-blue-500/30 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic skills added via Admin panel, if any */}
        {extraSkills.length > 0 && (
          <div className="surface-card mt-5 rounded-xl p-6">
            <h3 className="mb-4 text-sm font-medium tracking-tight text-zinc-200">
              Additional Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {extraSkills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-200"
                >
                  {skill.name}
                  {skill.category ? (
                    <span className="ml-1.5 text-zinc-500">
                      · {skill.category}
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
