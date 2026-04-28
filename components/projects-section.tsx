"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  // Only show the first 3 projects on the home page
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="py-6 px-6 relative z-10 w-full bg-transparent">
      <div className="max-w-screen-md mx-auto w-full">
        <div className="w-[100%] h-[1px] bg-zinc-600 dark:bg-zinc-600 mx-auto mb-10" />
        <div className="mb-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground mt-4 leading-relaxed">


            A minimal showcase of some web applications and projects I've built.
          </p>
        </div>

        <div className="flex flex-col">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col py-10 border-t border-zinc-200 first:border-t-0"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground/50 font-medium text-sm">
                    {String(index + 1).padStart(2, "0")} /
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-muted-foreground transition-colors">
                    {project.title}
                  </h3>
                </div>
                
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-foreground transition-all font-mono"
                >
                  Visit Site
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  >
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </a>
              </div>

              <div className="pl-0 md:pl-10">
                <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-2xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-medium tracking-wide text-muted-foreground bg-zinc-100 dark:bg-zinc-800 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex md:hidden items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-foreground transition-all font-mono"
                >
                  Visit Site
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-2 flex justify-center md:justify-start pl-0 md:pl-10">
          <Link
            href="/projects"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground text-background px-8 text-sm font-medium shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}



