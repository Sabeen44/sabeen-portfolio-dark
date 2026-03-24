'use client';
import TypeWriter from './TypeWriter';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' }
  })
};

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-8 pt-24 pb-12"
      style={{ background: '#0E0E10' }}>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT — Name & intro */}
        <div className="flex flex-col gap-6">

          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="show"
            className="text-xs tracking-[0.2em] text-white/40 uppercase font-mono">
            — Web Developer
          </motion.div>

        <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show"
  className="font-mono font-bold leading-none text-white"
  style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
  <TypeWriter words={['Web Dev.', 'Full Stack.', 'Problem Solver.', 'Sabeen.']} />
</motion.h1>

          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show"
            className="font-mono text-sm text-white/50 leading-relaxed max-w-sm">
            Passionate about building dynamic, responsive websites.
            Expertise in React, Node.js, and modern web technologies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show"
            className="flex gap-4 flex-wrap">
            <a href="#projects"
              className="font-mono text-xs tracking-widest uppercase px-6 py-3 bg-purple-500 text-white hover:bg-purple-400 transition-colors">
              View Projects
            </a>
            <a href="#"
              className="font-mono text-xs tracking-widest uppercase px-6 py-3 border border-white/20 text-white/60 hover:text-white hover:border-white/50 transition-colors">
              Resume
            </a>
          </motion.div>

          {/* Terminal-style stack list */}
          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show"
            className="font-mono text-xs text-white/30 flex flex-col gap-1 mt-2">
            <span><span className="text-purple-400">&gt;</span> React · Angular</span>
            <span><span className="text-purple-400">&gt;</span> Node.js · Express · MongoDB</span>
            <span><span className="text-purple-400">&gt;</span> Git · GitHub · Responsive Design</span>
          </motion.div>

        </div>

        {/* RIGHT — Stat cards */}
        <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show"
          className="grid grid-cols-2 gap-4">

          {[
            { label: 'STACK', value: 'Full Stack', color: 'text-purple-400' },
            { label: 'STATUS', value: 'Available', color: 'text-green-400' },
            { label: 'FOCUS', value: 'Frontend', color: 'text-white' },
            { label: 'BASED IN', value: 'Seattle', color: 'text-white' },
          ].map((card) => (
            <div key={card.label}
              className="border border-white/10 p-5 flex flex-col gap-2 hover:border-purple-400/50 transition-colors"
              style={{ background: '#161618' }}>
              <span className="font-mono text-xs text-white/30 tracking-widest">
                {card.label}
              </span>
              <span className={`font-mono text-base font-bold ${card.color}`}>
                {card.value}
              </span>
            </div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}