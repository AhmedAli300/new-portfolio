"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="py-6 px-6 relative z-10 w-full bg-transparent">
      <div className="max-w-screen-md mx-auto w-full">
        <div className="w-[100%] h-[1px] bg-zinc-600 dark:bg-zinc-600 mx-auto mb-16" />
        <div className="flex flex-col-reverse md:flex-row gap-12 md:items-center md:justify-between">

          {/* Summary Section */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a <span className="font-medium text-foreground">Front-End Developer</span> with 1.5 years of hands-on experience in React.js, Next.js, and React-Native, specializing in crafting responsive and scalable web applications.
              <br />
              <br />
              I am highly passionate about building exceptional user experiences and continuously learning new technologies to stay ahead in modern web development.
            </p>
          </div>

          {/* Photo Section */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 mx-auto md:mx-0">
             <div className="absolute inset-0 bg-zinc-200 rounded-2xl rotate-6 -z-10" />
             <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-xl bg-zinc-100">
               <Image 
                 src="/me.png" 
                 alt="Abdalrahman" 
                 fill 
                 sizes="(max-width: 768px) 192px, 256px"
                 className="object-cover"
                 priority
               />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
