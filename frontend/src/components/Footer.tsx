import React from "react";
import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "./icons/SocialIcons";
import { PROFILE } from "../data/portfolioContent";

interface FooterProps {
  onNavigateAdmin?: () => void;
  resumeUrl?: string;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateAdmin,
  resumeUrl = "/resume.pdf",
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090b] py-12">
      <div className="container-shell">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold tracking-tight text-zinc-100">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {PROFILE.title} · {PROFILE.educationShort}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-500 transition-colors hover:text-zinc-100"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 transition-colors hover:text-zinc-100"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="text-zinc-500 transition-colors hover:text-zinc-100"
            >
              <LeetCodeIcon className="size-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-zinc-500 transition-colors hover:text-zinc-100"
            >
              <Mail className="size-4" />
            </a>
            <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
            <a
              href={resumeUrl}
              download="Aditya_Shah_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
            >
              <FileDown className="size-3.5 text-blue-400" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <a
            href="/admin"
            onClick={(e) => {
              if (onNavigateAdmin) {
                e.preventDefault();
                onNavigateAdmin();
              }
            }}
            className="font-mono text-[11px] text-zinc-600 transition-colors hover:text-zinc-300"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
};
