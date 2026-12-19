import React from "react";
import { Certification } from "../types";
import { SectionHeader } from "./SectionHeader";
import { ACHIEVEMENTS } from "../data/portfolioContent";
import { getImageUrl } from "../lib/api";
import {
  Trophy,
  Award,
  ArrowUpRight,
  FileText,
  ExternalLink,
  Eye,
} from "lucide-react";

interface AchievementsSectionProps {
  certifications: Certification[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  certifications,
}) => {
  return (
    <section
      id="achievements"
      className="border-t border-white/[0.06] bg-white/[0.01] py-24 md:py-32"
      data-reveal
    >
      <div className="container-shell">
        <SectionHeader
          index="04"
          label="Experience & Achievements"
          title="Hackathons, recognitions, and certifications."
          subtitle="Milestones across national hackathons, IIT Kanpur proctored certifications, and consistent algorithmic problem solving."
        />

        {/* Structured achievement timeline */}
        <ol className="relative space-y-5 border-l border-white/[0.1] pl-6 sm:pl-8">
          {ACHIEVEMENTS.map((item) => (
            <li key={item.id} className="relative">
              {/* Timeline marker dot */}
              <span
                className="absolute -left-[29px] top-6 flex h-2.5 w-2.5 rounded-full border-2 border-[#09090b] bg-blue-500 ring-4 ring-blue-500/15 sm:-left-[37px]"
                aria-hidden="true"
              />

              <article className="surface-card surface-card-hover rounded-xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-400">
                        <Trophy className="size-3" />
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="pt-1 text-base font-semibold tracking-tight text-zinc-100 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-400 sm:text-sm">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>

                {item.linkUrl && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                  >
                    <span>{item.linkLabel || "View details"}</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>

        {/* Dynamic uploaded certifications from backend / Admin (preserves PDF viewing) */}
        {certifications.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/[0.06]">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-zinc-100">
                  <Award className="size-5 text-blue-400" />
                  <span>Additional Certifications</span>
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Verified course certificates and training credentials.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => {
                const resolvedUrl = cert.image_url
                  ? getImageUrl(cert.image_url)
                  : null;
                const isPdf = resolvedUrl
                  ? /\.pdf(\?.*)?$/i.test(resolvedUrl)
                  : false;

                return (
                  <article
                    key={cert.id}
                    className="surface-card surface-card-hover flex flex-col rounded-xl p-5"
                  >
                    {resolvedUrl &&
                      (isPdf ? (
                        <div className="mb-4 flex aspect-[16/9] w-full flex-col items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] p-4 text-center">
                          <FileText className="mb-2 size-7 text-blue-400" />
                          <span className="line-clamp-1 text-xs font-medium text-zinc-300">
                            {cert.title}
                          </span>
                          <a
                            href={resolvedUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-500/20 hover:text-white"
                          >
                            <Eye className="size-3" />
                            <span>Open PDF</span>
                          </a>
                        </div>
                      ) : (
                        <img
                          src={resolvedUrl}
                          alt={cert.title}
                          loading="lazy"
                          className="mb-4 aspect-[16/9] w-full rounded-lg border border-white/[0.08] object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ))}

                    <div className="font-mono text-[11px] text-zinc-500">
                      {cert.issued_on || "Certificate"}
                    </div>
                    <h4 className="mt-1.5 text-sm font-semibold leading-snug text-zinc-100">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-zinc-400">
                      {cert.issuer}
                    </p>

                    {(resolvedUrl || cert.credential_url) && (
                      <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                        {resolvedUrl && (
                          <a
                            href={resolvedUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                          >
                            {isPdf ? (
                              <>
                                <FileText className="size-3.5" />
                                <span>View PDF</span>
                              </>
                            ) : (
                              <>
                                <Eye className="size-3.5" />
                                <span>View Image</span>
                              </>
                            )}
                          </a>
                        )}
                        {cert.credential_url && (
                          <a
                            href={cert.credential_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                          >
                            <span>Credential</span>
                            <ExternalLink className="size-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
