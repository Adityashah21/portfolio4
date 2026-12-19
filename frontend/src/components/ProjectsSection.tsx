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
  ShoppingBag,
  MessageSquareHeart,
  ShieldCheck,
  QrCode,
  FolderGit2,
} from "lucide-react";

interface ProjectsSectionProps {
  projects: Project[];
}

/**
 * Minimal, bespoke product preview chrome for featured projects when no
 * uploaded screenshot image is attached.
 */
const ProjectPreviewVisual: React.FC<{
  type: FeaturedProject["visualType"];
  title: string;
}> = ({ type, title }) => {
  const configs: Record<
    FeaturedProject["visualType"],
    {
      icon: React.ElementType;
      label: string;
      rows: { k: string; v: string }[];
      accentClass: string;
    }
  > = {
    rescrafted: {
      icon: ShoppingBag,
      label: "rescrafted-frontend.vercel.app",
      rows: [
        { k: "CATALOG", v: "100+ Recycled Listings" },
        { k: "API LAYER", v: "10+ REST Endpoints · CRUD" },
        { k: "SECURITY", v: "JWT Session Auth" },
      ],
      accentClass: "from-blue-500/20 via-blue-500/5 to-transparent",
    },
    warmspace: {
      icon: MessageSquareHeart,
      label: "warmspacefrontend.vercel.app",
      rows: [
        { k: "REAL-TIME", v: "Socket.IO Two-Way Chat" },
        { k: "COMMUNITY", v: "Anonymous Posts & Badges" },
        { k: "FEATURES", v: "Personal Journaling" },
      ],
      accentClass: "from-blue-500/20 via-indigo-500/5 to-transparent",
    },
    grievance: {
      icon: ShieldCheck,
      label: "gniot-grievance-system",
      rows: [
        { k: "ACCESS", v: "Student · Officer · Admin" },
        { k: "AI / NLP", v: "Complaint Analysis & Routing" },
        { k: "WORKFLOW", v: "Voice Reporting (In Dev)" },
      ],
      accentClass: "from-sky-500/20 via-blue-500/5 to-transparent",
    },
    dineshop: {
      icon: QrCode,
      label: "dine-shop-ai.vercel.app",
      rows: [
        { k: "ARCHITECTURE", v: "Multi-Tenant (shopId)" },
        { k: "ML ENGINE", v: "scikit-learn Demand Model" },
        { k: "COMMERCE", v: "QR Menus · Razorpay · Live Orders" },
      ],
      accentClass: "from-blue-600/20 via-blue-400/5 to-transparent",
    },
  };

  const cfg = configs[type];
  const Icon = cfg.icon;

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#0c0c0f] p-5">
      {/* Soft top radial highlight */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cfg.accentClass}`}
        aria-hidden="true"
      />
      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Minimal browser top bar */}
      <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#131317]/90 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
        <span className="truncate px-3 font-mono text-[11px] text-zinc-400">
          {cfg.label}
        </span>
        <Icon className="size-3.5 shrink-0 text-blue-400" />
      </div>

      {/* Architectural mini summary rows */}
      <div className="relative z-10 mt-auto space-y-2 rounded-xl border border-white/[0.08] bg-[#111115]/90 p-3.5 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <span className="text-xs font-medium text-zinc-200 truncate">
            {title}
          </span>
          <span className="font-mono text-[10px] text-blue-400 shrink-0 ml-2">
            MERN
          </span>
        </div>
        <div className="grid gap-1.5">
          {cfg.rows.map((row) => (
            <div
              key={row.k}
              className="flex items-center justify-between gap-3 text-[11px]"
            >
              <span className="font-mono text-zinc-500 shrink-0">{row.k}</span>
              <span className="truncate text-zinc-300 text-right">{row.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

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
            const uploadedImg = backendMatch?.image_url
              ? getImageUrl(backendMatch.image_url)
              : null;

            return (
              <article
                key={project.id}
                className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Visual header: uploaded screenshot if available, else minimal architecture preview */}
                {uploadedImg ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-zinc-900">
                    <img
                      src={uploadedImg}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <ProjectPreviewVisual
                    type={project.visualType}
                    title={project.title}
                  />
                )}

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
