"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-x-hidden min-h-screen">
        <div className="flex flex-col justify-center max-w-3xl mx-auto w-full px-6 pt-28 pb-16 relative z-10">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              Crafting scalable web apps with exceptional user experiences.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6 mt-8"
          >
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              I'm Abdalrahman, a Front-End Developer specializing in React.js, Next.js, and React-Native. I help businesses build responsive dynamic dashboards and solutions from idea to production.
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-8 border-y border-zinc-200 dark:border-zinc-800 mt-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">1.5+ yrs</span>
                <span className="text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-bold">Experience</span>
              </div>
              <div className="flex flex-col gap-0.5 border-x border-zinc-200 dark:border-zinc-800 px-4 sm:px-8">
                <span className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">2</span>
                <span className="text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-bold">Companies</span>
              </div>
              <div className="flex flex-col gap-0.5 pl-2 sm:pl-4">
                <span className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">{projects.length}+</span>
                <span className="text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-bold">Projects</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Link
                href="#about"
                className="inline-flex h-12 items-center justify-center rounded-full bg-foreground text-background px-8 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                See What I Do
              </Link>
              <a
                href="/abdelrhamn_Frontend_React.pdf"
                download="Abdelrahman_Mohamed_CV.pdf"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm px-8 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>
                </svg>
                Download CV
              </a>
            </div>
          </motion.div>
        </div>

        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
      </main>
    </>
  );
}





