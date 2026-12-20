import React from "react";
import { ArrowDownRight, FileDown, Mail, Terminal, MapPin, GraduationCap } from "lucide-react";
import { Button } from "./ui/button";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "./icons/SocialIcons";
import { PROFILE } from "../data/portfolioContent";

interface HeroProps {
  resumeUrl?: string;
}

export const Hero: React.FC<HeroProps> = ({ resumeUrl = "/resume.pdf" }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Restrained architectural grid & ambient glow */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-blue-600/[0.12] blur-[120px] animate-ambient-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[10%] bottom-[15%] h-[300px] w-[360px] rounded-full bg-blue-500/[0.05] blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-shell relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* Primary editorial column */}
          <div className="animate-fade-up">
            {/* Subtle availability badge */}
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-medium text-zinc-200">{PROFILE.availability}</span>
              <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
              <span className="hidden text-zinc-400 sm:inline">Software Engineering &amp; Full-Stack Roles</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl lg:leading-[1.06]">
              {PROFILE.name}
            </h1>

            {/* Title */}
            <p className="mt-4 text-lg font-medium tracking-tight text-blue-400 sm:text-xl lg:text-2xl">
              {PROFILE.title}
            </p>

            {/* Impactful introduction */}
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              B.Tech Computer Science student focused on building scalable MERN-stack
              applications, resilient backend APIs, JWT-secured architectures, and
              real-time web systems that solve real-world problems.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button asChild variant="default" size="lg">
                <a href="#projects">
                  <span>View My Projects</span>
                  <ArrowDownRight className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={resumeUrl}
                  download="Aditya_Shah_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileDown className="size-4 text-blue-400" />
                  <span>Download Resume</span>
                </a>
              </Button>
            </div>

            {/* Social & Contact links */}
            <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="size-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="size-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                aria-label="Email Aditya Shah"
              >
                <Mail className="size-4" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                aria-label="LeetCode Profile"
              >
                <LeetCodeIcon className="size-4" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* Right column: minimal developer snapshot card */}
          <aside
            aria-label="Developer profile summary"
            className="surface-card overflow-hidden rounded-2xl animate-fade-up [animation-delay:120ms]"
          >
            {/* Card top chrome */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Terminal className="size-3.5 text-blue-400" />
                <span>developer.profile</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-400/90">
                active
              </span>
            </div>

            {/* Structured JSON-inspired engineering overview */}
            <div className="p-5 sm:p-6">
              <dl className="space-y-4 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-3.5">
                  <dt className="text-zinc-500">role</dt>
                  <dd className="text-zinc-100">Full Stack MERN Developer</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-3.5">
                  <dt className="text-zinc-500">core_stack</dt>
                  <dd className="text-blue-300">
                    MongoDB · Express · React · Node.js
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-3.5">
                  <dt className="text-zinc-500">focus</dt>
                  <dd className="text-zinc-200">
                    REST APIs · JWT Auth · Socket.IO · AI Apps
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-3.5">
                  <dt className="text-zinc-500">problem_solving</dt>
                  <dd className="text-zinc-200">
                    {PROFILE.dsaCount} DSA problems · NPTEL DSA Certified
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1 font-sans text-xs text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="size-3.5 shrink-0 text-blue-400" />
                    <span>GNIOT &apos;27</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="size-3.5 shrink-0 text-blue-400" />
                    <span>Greater Noida</span>
                  </div>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
