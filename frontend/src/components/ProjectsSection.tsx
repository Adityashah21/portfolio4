import React from "react";
import { Project } from "../types";
import { SectionHeader } from "./SectionHeader";
import { FEATURED_PROJECTS, FeaturedProject } from "../data/portfolioContent";
import { getImageUrl } from "../lib/api";
import { Button } from "./ui/button";
import { GithubIcon } from "./icons/SocialIcons";
import {
  ArrowUpRight,
  Check,
  FolderGit2,
} from "lucide-react";

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  // Match uploaded screenshots from backend/Admin by project ID or title
  const findBackendProject = (fp: FeaturedProject) =>
    projects.find(
      (p) =>
        p.id === fp.id ||
        p.title.toLowerCase().includes(fp.title.toLowerCase().split(" ")[0])
    );

  const featuredIds = new Set(FEATURED_PROJECTS.map((p) => p.id));
  const featuredPrefixes = FEATURED_PROJECTS.map((p) =>
    p.title.toLowerCase().split(" ")[0]
  );

  // Additional custom projects added via Admin (exclude default template duplicate)
  const additionalProjects = projects.filter((p) => {
    const lowerTitle = p.title.toLowerCase();
    if (featuredIds.has(p.id)) return false;
    if (p.id === "webslinger-questfolio") return false;
    if (featuredPrefixes.some((prefix) => lowerTitle.includes(prefix))) {
      return false;
    }
    return true;
  });

  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] py-24 md:py-32"
      data-reveal
    >
      <div className="container-shell">
        <SectionHeader
          index="03"
          label="Featured Projects"
          title="Selected engineering work."
          subtitle="Full-stack web platforms built with the MERN stack, real-time Socket.IO messaging, multi-tenant architectures, and practical AI/ML integrations."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => {
            const backendMatch = findBackendProject(project);
            const primaryImg = backendMatch?.image_url
              ? getImageUrl(backendMatch.image_url)
              : project.imageUrl;

            return (
              <article
                key={project.id}
                className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Visual header: real project screenshot with clean preview fallback */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0c0c0f]">
                  <img
                    src={primaryImg}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    onError={(e) => {
                      if (e.currentTarget.src !== window.location.origin + project.imageUrl) {
                        e.currentTarget.src = project.imageUrl;
                      } else {
                        e.currentTarget.style.display = "none";
                      }
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114]/60 via-transparent to-transparent" aria-hidden="true" />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Meta header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-zinc-500">
                      0{idx + 1} · {project.role}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        project.status === "Deployed"
                          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                          : "border-blue-500/25 bg-blue-500/10 text-blue-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-blue-400">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-zinc-300 sm:text-[13px]"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                    {project.liveUrl && (
                      <Button asChild variant="default" size="sm">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <GithubIcon className="size-3.5" />
                          <span>GitHub</span>
                        </a>
                      </Button>
                    )}
                    {project.secondaryGithubUrl && (
                      <Button asChild variant="ghost" size="sm">
                        <a
                          href={project.secondaryGithubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <GithubIcon className="size-3.5" />
                          <span>{project.secondaryGithubLabel || "Backend"}</span>
                        </a>
                      </Button>
                    )}
                    {!project.githubUrl && (
                      <span className="inline-flex h-8 items-center rounded-md border border-white/[0.06] bg-white/[0.02] px-3 font-mono text-[11px] text-zinc-500">
                        Source: Private Repo
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dynamic additional projects from Admin panel */}
        {additionalProjects.length > 0 && (
          <div className="mt-14">
            <h3 className="mb-6 flex items-center gap-2 text-lg font-medium tracking-tight text-zinc-200">
              <FolderGit2 className="size-4 text-blue-400" />
              <span>More Projects</span>
            </h3>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {additionalProjects.map((project) => (
                <article
                  key={project.id}
                  className="surface-card surface-card-hover flex flex-col overflow-hidden rounded-xl p-6"
                >
                  {project.image_url && (
                    <img
                      src={getImageUrl(project.image_url)}
                      alt={project.title}
                      loading="lazy"
                      className="mb-4 aspect-video w-full rounded-lg border border-white/[0.08] object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                  <h4 className="text-base font-semibold text-zinc-100">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {project.live_url && (
                      <Button asChild variant="default" size="sm">
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      </Button>
                    )}
                    {project.repo_url && (
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={project.repo_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <GithubIcon className="size-3.5" />
                          <span>GitHub</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
