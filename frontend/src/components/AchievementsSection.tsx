import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Certification } from "../types";
import { SectionHeader } from "./SectionHeader";
import {
  ACHIEVEMENTS,
  VERIFIED_CERTIFICATES,
  VerifiedCertificate,
} from "../data/portfolioContent";
import { getImageUrl } from "../lib/api";
import {
  Trophy,
  Award,
  ArrowUpRight,
  FileText,
  ExternalLink,
  Download,
  Eye,
  X,
} from "lucide-react";

interface AchievementsSectionProps {
  certifications: Certification[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  certifications,
}) => {
  const [previewCert, setPreviewCert] = useState<{
    title: string;
    issuer: string;
    url: string;
    type: "pdf" | "image";
  } | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [previewCert]);

  // Merge any extra backend/Admin certificates that don't duplicate the 12 hosted ones
  const hostedKeys = VERIFIED_CERTIFICATES.map((c) =>
    c.title.toLowerCase().replace(/[^a-z0-9]/g, "")
  );

  const extraAdminCerts: VerifiedCertificate[] = certifications
    .filter((c) => {
      const normalized = (c.title || "").toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!normalized) return false;
      // Skip legacy Render copies of certs already permanently hosted under /certificates/
      const duplicatePrefixes = [
        "webdevelopmentforbeginners",
        "javascriptforbeginners",
        "programmingfundamentalsusingpython",
        "peertrainingonwebdevelopment",
        "eertrainingonwebdevelopment",
        "introductiontofrontenddevelopment",
      ];
      if (duplicatePrefixes.some((p) => normalized.includes(p))) return false;
      return !hostedKeys.some((hk) => hk.includes(normalized) || normalized.includes(hk));
    })
    .map((c) => {
      const resolvedUrl = c.image_url ? getImageUrl(c.image_url) : "";
      const isPdf = /\.pdf(\?.*)?$/i.test(resolvedUrl);
      return {
        id: c.id,
        title: c.title,
        issuer: c.issuer,
        issuedOn: c.issued_on || "Certificate",
        fileUrl: resolvedUrl,
        fileType: isPdf ? "pdf" : "image",
        verifyUrl: c.credential_url || undefined,
      };
    });

  const allCertificates = [...VERIFIED_CERTIFICATES, ...extraAdminCerts];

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
          subtitle="Milestones across hackathons, IIT Kanpur programs, and consistent algorithmic problem solving — each backed by verifiable certificates."
        />

        {/* Structured achievement timeline */}
        <ol className="relative space-y-5 border-l border-white/[0.1] pl-6 sm:pl-8">
          {ACHIEVEMENTS.map((item) => (
            <li key={item.id} className="relative">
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

                {(item.certificateUrl || item.linkUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    {item.certificateUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewCert({
                            title: item.title,
                            issuer: item.organization,
                            url: item.certificateUrl!,
                            type: item.certificateType || "pdf",
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                      >
                        <Eye className="size-3.5" />
                        <span>View Certificate</span>
                      </button>
                    )}
                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200"
                      >
                        <span>Open File</span>
                        <ArrowUpRight className="size-3" />
                      </a>
                    )}
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                      >
                        <span>{item.linkLabel || "View details"}</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>

        {/* All verified certificates grid */}
        <div className="mt-20 border-t border-white/[0.06] pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-zinc-100">
                <Award className="size-5 text-blue-400" />
                <span>Certificates &amp; Credentials</span>
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Click any certificate to preview inline or open the full PDF/image in a new tab.
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-400">
              {allCertificates.length} Verified
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allCertificates.map((cert) => {
              const hasFile = Boolean(cert.fileUrl);
              const isPdf = cert.fileType === "pdf";

              return (
                <article
                  key={cert.id}
                  className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-xl"
                >
                  {/* Visual preview header */}
                  {hasFile ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewCert({
                          title: cert.title,
                          issuer: cert.issuer,
                          url: cert.fileUrl,
                          type: cert.fileType,
                        })
                      }
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0c0c0f] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      aria-label={`Preview ${cert.title}`}
                    >
                      {isPdf ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-500/[0.08] via-zinc-900/60 to-[#0c0c0f] p-5 text-center transition-colors group-hover:from-blue-500/[0.14]">
                          <span className="absolute left-3 top-3 rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-blue-300">
                            PDF
                          </span>
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-400 transition-transform duration-300 group-hover:scale-105">
                            <FileText className="size-6" />
                          </div>
                          <span className="mt-3 line-clamp-2 max-w-[90%] text-xs font-medium text-zinc-200">
                            {cert.title}
                          </span>
                          <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400 group-hover:text-blue-300 transition-colors">
                            <Eye className="size-3" />
                            <span>Click to preview</span>
                          </span>
                        </div>
                      ) : (
                        <>
                          <img
                            src={cert.fileUrl}
                            alt={cert.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/35">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                              <Eye className="size-3.5 text-blue-400" />
                              Preview
                            </span>
                          </div>
                          <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-zinc-950/75 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                            IMG
                          </span>
                        </>
                      )}
                    </button>
                  ) : null}

                  {/* Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                      <span>{cert.issuedOn}</span>
                      {cert.credentialCode && (
                        <span className="truncate max-w-[60%] text-zinc-400">
                          {cert.credentialCode}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 text-sm font-semibold leading-snug text-zinc-100">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-zinc-400">
                      {cert.issuer}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.06] mt-4">
                      {hasFile && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewCert({
                                title: cert.title,
                                issuer: cert.issuer,
                                url: cert.fileUrl,
                                type: cert.fileType,
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                          >
                            <Eye className="size-3.5" />
                            <span>Preview</span>
                          </button>
                          <a
                            href={cert.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
                          >
                            <ExternalLink className="size-3" />
                            <span>Open</span>
                          </a>
                          <a
                            href={cert.fileUrl}
                            download
                            className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-200 ml-auto"
                            title={`Download ${cert.title}`}
                            aria-label={`Download ${cert.title}`}
                          >
                            <Download className="size-3.5" />
                          </a>
                        </>
                      )}
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-blue-300"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="size-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Inline Certificate Preview Lightbox Modal (portaled to body so section transforms never clip it) */}
      {previewCert &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
            onClick={() => setPreviewCert(null)}
          >
            <div
              className="flex max-h-[90dvh] h-[86dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111114] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-zinc-100">
                    {previewCert.title}
                  </h3>
                  <p className="truncate text-xs text-zinc-400">
                    {previewCert.issuer}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={previewCert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.09] hover:text-white"
                  >
                    <ExternalLink className="size-3.5 text-blue-400" />
                    <span className="hidden sm:inline">Open in New Tab</span>
                  </a>
                  <a
                    href={previewCert.url}
                    download
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.09] hover:text-white"
                  >
                    <Download className="size-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/[0.1] hover:text-white"
                    aria-label="Close preview"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#09090b] p-3 sm:p-5">
                {previewCert.type === "pdf" ? (
                  <iframe
                    src={`${previewCert.url}#toolbar=1`}
                    title={previewCert.title}
                    className="h-full w-full rounded-lg border border-white/[0.08] bg-white"
                  />
                ) : (
                  <img
                    src={previewCert.url}
                    alt={previewCert.title}
                    className="max-h-full max-w-full rounded-lg border border-white/[0.08] object-contain"
                  />
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
