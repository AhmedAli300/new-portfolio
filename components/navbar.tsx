"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { ModeToggle } from "./mode-toggle";

export function Navbar() {
  const links = [
    { name: "About", href: "/#about" },
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
  ];

  return (
    <motion.div
      className="fixed top-8 left-0 right-0 z-50 flex justify-center"
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <motion.nav
        className="flex items-center px-6 py-3 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-200/50 dark:shadow-none rounded-full mx-4"
        // إعداد التأثير العائم (الصعود والنزول بسلاسة بشكل مستمر)
        animate={{ y: [0, -6, 0] }}
        transition={{
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
      >
        <div className="flex items-center gap-4 sm:gap-8">
          {/* Links - Always visible now */}
          <div className="flex gap-4 sm:gap-6 items-center">
            {links.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <Link
                  href={link.href}
                  className="text-[10px] sm:text-xs md:text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Divider - Hidden on mobile */}
          <div className="hidden sm:block w-px h-5 bg-zinc-300 dark:bg-zinc-800" />

          {/* Social Icons & Mode Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            <motion.div
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <a
                href="https://github.com/AbdelrahmanMohamed-sa3oor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors block"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.12-.34 6.4-1.54 6.4-6.9a5.4 5.4 0 0 0-1.5-3.8 5.1 5.1 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.6 5 2 5 2a5.1 5.1 0 0 0-.1 3.8A5.4 5.4 0 0 0 3.4 9.6c0 5.38 3.28 6.58 6.4 6.9a4.8 4.8 0 0 0-1 3.02V22" /><path d="M9 20c-4.5 1.5-5-2.5-7-3" />
                </svg>
              </a>
            </motion.div>

            <motion.div
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <a
                href="https://www.linkedin.com/in/abdelrahman-mohamed-47416125b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-[#0A66C2] transition-colors block"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </motion.div>

            <div className="hidden sm:block w-px h-4 bg-zinc-200 dark:bg-zinc-700 mx-1" />

            {/* Mode toggle - hidden on mobile header, shown on desktop header */}
            <div className="hidden sm:block">
              <ModeToggle />
            </div>
          </div>
        </div>
      </motion.nav>
    </motion.div>
  );
}






