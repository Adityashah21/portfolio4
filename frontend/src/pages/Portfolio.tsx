import React, { useEffect } from "react";
import { PortfolioData } from "../types";
import { getImageUrl } from "../lib/api";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { AchievementsSection } from "../components/AchievementsSection";
import { EducationSection } from "../components/EducationSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

interface PortfolioProps {
  data: PortfolioData;
  onNavigateAdmin: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({
  data,
  onNavigateAdmin,
}) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealElements = document.querySelectorAll("[data-reveal]");

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      revealElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => {
      el.classList.add("reveal-ready");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [data]);

  const resumeUrl = getImageUrl(data.resume_url || "/resume.pdf");

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar resumeUrl={resumeUrl} />
      <main>
        <Hero resumeUrl={resumeUrl} />
        <AboutSection />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <AchievementsSection certifications={data.certifications} />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer onNavigateAdmin={onNavigateAdmin} resumeUrl={resumeUrl} />
    </div>
  );
};
