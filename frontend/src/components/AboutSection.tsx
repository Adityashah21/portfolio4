import React from "react";
import { SectionHeader } from "./SectionHeader";
import { Server, Layers, Radio, Cpu } from "lucide-react";
import { PROFILE } from "../data/portfolioContent";

const FOCUS_AREAS = [
  {
    icon: Layers,
    title: "Full-Stack MERN Engineering",
    description:
      "End-to-end web platforms built with React.js, Node.js, Express.js, and MongoDB with clean state management and responsive UIs.",
  },
  {
    icon: Server,
    title: "Backend & API Architecture",
    description:
      "Designing RESTful APIs, multi-tenant data isolation, JWT authentication, bcrypt security, and resilient database schemas.",
  },
  {
    icon: Radio,
    title: "Real-Time & Payments",
    description:
      "Implementing low-latency bidirectional messaging with Socket.IO and payment integrations using Razorpay.",
  },
  {
    icon: Cpu,
    title: "DSA & AI-Powered Apps",
    description:
      "Strong grounding in Data Structures & Algorithms (150+ solved) while integrating ML/NLP features into full-stack workflows.",
  },
];

const KEY_STATS = [
  { value: "4", label: "Featured Projects" },
  { value: PROFILE.dsaCount, label: "DSA Problems Solved" },
  { value: "Top 7", label: "Yukti Hackathon (500+)" },
  { value: "2027", label: "B.Tech CSE Graduation" },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-t border-white/[0.06] py-24 md:py-32"
      data-reveal
    >
      <div className="container-shell">
        <SectionHeader
          index="01"
          label="About Me"
          title="Building software with clarity, structure, and scale."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Editorial narrative */}
          <div className="space-y-5 text-base leading-8 text-zinc-400">
            <p className="text-zinc-200 text-lg leading-8 font-normal">
              I&apos;m Aditya Shah, a B.Tech Computer Science and Engineering student
              at Greater Noida Institute of Technology (2023–2027), specializing in
              Full Stack Development with the MERN stack.
            </p>
            <p>
              I enjoy working deep across the stack — from crafting clean, responsive
              React interfaces to architecting backend services, REST APIs, JWT-based
              authentication systems, and well-structured databases using MongoDB,
              Mongoose, and SQL.
            </p>
            <p>
              My engineering foundation is reinforced by consistent problem-solving in
              Data Structures and Algorithms, with {PROFILE.dsaCount} problems solved
              and an NPTEL Data Structures and Algorithms certification from IIT Kanpur. I&apos;m also
              actively exploring AI-powered full-stack applications that combine
              practical web platforms with intelligent routing and prediction.
            </p>

            {/* Minimal stats row */}
            <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 border-t border-white/[0.08]">
              {KEY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Focus areas 2x2 grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {FOCUS_AREAS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="surface-card surface-card-hover rounded-xl p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-base font-medium tracking-tight text-zinc-100">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
