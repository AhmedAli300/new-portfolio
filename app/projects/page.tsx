"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { projects } from "@/data/projects";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-transparent pt-32 pb-24 px-6">
        <div className="max-w-screen-md mx-auto w-full">
          
          {/* Header */}
          <div className="mb-20 flex flex-col gap-6">
            <div>
              <Link
                href="/"
                className="inline-flex h-9 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-4 text-xs font-semibold text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-700"
              >
                ← Back
              </Link>
            </div>
            
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Archive
              </h1>
              <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
                A comprehensive list of my software engineering projects, emphasizing the core technologies and features without the noise.
              </p>
            </div>
          </div>

          <div className="flex flex-col">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group flex flex-col py-10 border-t border-zinc-200 dark:border-zinc-800 first:border-t-0"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <span className="text-zinc-400 dark:text-zinc-600 font-medium text-sm">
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
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-zinc-900 dark:hover:decoration-zinc-100 transition-all"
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
                  <p className="text-muted-foreground text-base leading-relaxed mb-6 max-width-2xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-xs font-medium tracking-wide text-muted-foreground bg-zinc-100 dark:bg-zinc-800 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}

