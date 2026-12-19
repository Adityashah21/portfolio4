import React, { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { GithubIcon, LinkedinIcon } from "./icons/SocialIcons";
import { PROFILE } from "../data/portfolioContent";
import {
  Mail,
  Phone,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";

export const ContactSection: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      toast.success("Email address copied to clipboard");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Unable to copy automatically — please select and copy the email.");
    }
  };

  const buildMessageBody = () => {
    return [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      "",
      message.trim(),
    ].join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
    toast.success("Opening your email client with your message pre-filled.");
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${subject.trim() || `Portfolio Inquiry from ${name.trim()}`}\n\n${buildMessageBody()}`
      );
      toast.success("Message draft copied to clipboard.");
    } catch {
      toast.error("Could not copy draft.");
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] bg-white/[0.01] py-24 md:py-32"
      data-reveal
    >
      <div className="container-shell">
        <SectionHeader
          index="06"
          label="Contact"
          title="Let's build something together."
          subtitle="Open to full-stack developer roles, software engineering internships, and technical collaborations. Reach out directly via email or the form below."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Direct contact details */}
          <div className="space-y-4">
            {/* Email card with one-click copy */}
            <div className="surface-card flex items-center justify-between gap-3 rounded-xl p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <Mail className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-zinc-100 hover:text-blue-400 transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                aria-label="Copy email address"
                title="Copy email"
              >
                {copiedEmail ? (
                  <Check className="size-3.5 text-emerald-400" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="surface-card flex items-center gap-3.5 rounded-xl p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                <Phone className="size-4" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Phone</p>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="text-sm font-medium text-zinc-100 hover:text-blue-400 transition-colors"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="surface-card flex items-center gap-3.5 rounded-xl p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                <MapPin className="size-4" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Location</p>
                <p className="text-sm font-medium text-zinc-100">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* Social profiles */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-hover group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-200 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedinIcon className="size-4 text-blue-400" />
                  LinkedIn
                </span>
                <ArrowUpRight className="size-3.5 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-hover group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-200 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GithubIcon className="size-4 text-zinc-300" />
                  GitHub
                </span>
                <ArrowUpRight className="size-3.5 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
              </a>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="surface-card rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-zinc-300"
                >
                  Name
                </label>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-zinc-300"
                >
                  Email
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                />
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="text-xs font-medium text-zinc-300"
              >
                Subject <span className="text-zinc-500">(optional)</span>
              </label>
              <Input
                id="contact-subject"
                type="text"
                placeholder="Role opportunity, collaboration, or question"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="mt-4 space-y-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-zinc-300"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                placeholder="Share a brief note about the role, project, or how we can work together..."
                required
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button type="submit" variant="primary" size="lg">
                <Send className="size-4" />
                <span>Send Message</span>
              </Button>
              {submitted && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCopyDraft}
                >
                  <Copy className="size-4" />
                  <span>Copy Draft</span>
                </Button>
              )}
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              Submitting opens your default email app pre-filled to{" "}
              <span className="text-zinc-400">{PROFILE.email}</span>.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
