"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const subY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const labelY = useTransform(scrollYProgress, [0, 1], [0, -240]);

  return (
    <section
      ref={ref}
      className="relative z-10 flex h-[100vh] w-full flex-col items-center justify-center overflow-hidden"
    >
      <motion.span
        style={{ y: labelY }}
        className="mb-6 font-mono text-xs uppercase tracking-[0.4em] text-cyan-200/70"
      >
        Edição Zero — Continuum
      </motion.span>

      <motion.h1
        style={{ y: titleY, opacity }}
        className="pointer-events-none select-none text-center text-[14vw] font-semibold leading-[0.85] tracking-tight text-white sm:text-[11vw]"
      >
        CONTINUUM
      </motion.h1>

      <motion.p
        style={{ y: subY, opacity }}
        className="mt-8 max-w-xl text-center text-base font-light text-white/60 sm:text-lg"
      >
        Uma única forma. Infinitas transformações. Role para entrar em um
        universo onde matéria, luz e movimento se tornam um só objeto vivo.
      </motion.p>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Role</span>
        <div className="h-10 w-px animate-pulse bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
}
