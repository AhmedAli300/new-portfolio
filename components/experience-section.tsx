"use client";

import { motion } from "framer-motion";

export function ExperienceSection() {
  const experiences = [
    {
      role: "Front-End Developer",
      company: "SFGCO (Saudi Arabia)",
      date: "Present",
      description:
        "Working on developing and maintaining dynamic dashboards and business solutions using React and Next.js, improving UI performance, and collaborating with backend teams to deliver high-quality features.",
    },
    {
      role: "Front-End Developer (Remote)",
      company: "Tech Solutions",
      date: "Previous",
      description:
        "Built scalable, responsive web apps with React.js and Next.js. Collaborated with backend and design teams to deliver features efficiently.",
    },
  ];

  const internships = [
    {
      role: "Intensive Code Camp - Full Stack (MERN Track)",
      company: "ITI - Qena Branch",
      date: "Dec 2024 - Apr 2025",
    },
    {
      role: "Intensive Code Camp - Software Fundamental",
      company: "ITI - Qena Branch",
      date: "Dec 2024",
    },
  ];

  return (
    <section id="experience" className="py-16 px-6 relative z-10 w-full bg-transparent">
      <div className="max-w-screen-md mx-auto w-full">
        <div className="w-[100%] h-[1px] bg-zinc-600 dark:bg-zinc-600 mx-auto mb-16" />
        <motion.h2
          initial={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-tight text-foreground mb-12 text-center"
        >
          Professional Journey
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Work Experience */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-900 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              Work Experience
            </h3>
            <div className="flex flex-col gap-10">
              {experiences.map((exp, index) => (
                <div key={index} className="flex flex-col gap-2 relative pl-6 border-l border-zinc-200">
                  <span className="absolute -left-[4.5px] top-2 w-[8px] h-[8px] rounded-full bg-zinc-900 dark:bg-zinc-100" />
                  <h4 className="font-bold text-foreground">{exp.role}</h4>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {exp.company} • {exp.date}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Internships */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-muted-foreground dark:text-zinc-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              Internships
            </h3>
            <div className="flex flex-col gap-10">
              {internships.map((item, index) => (
                <div key={index} className="flex flex-col gap-2 relative pl-6 border-l border-zinc-200">
                  <span className="absolute -left-[4.5px] top-2 w-[8px] h-[8px] rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  <h4 className="font-bold text-foreground">{item.role}</h4>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {item.company} • {item.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
