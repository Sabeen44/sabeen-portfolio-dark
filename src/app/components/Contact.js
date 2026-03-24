'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const links = [
  { label: 'Email', value: 'sh.sabeen@gmail.com', href: 'mailto:sh.sabeen@gmail.com', color: 'hover:text-purple-400' },
  { label: 'GitHub', value: 'Sabeen44', href: 'https://github.com/Sabeen44', color: 'hover:text-green-400' },
  { label: 'LinkedIn', value: 'Sabeen', href: '#', color: 'hover:text-blue-400' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="px-8 py-24" style={{ background: '#0E0E10' }}>
      <div className="max-w-6xl w-full mx-auto">

        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-[0.2em] text-purple-400 uppercase">
            05 — Contact
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left — heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h2 className="font-mono text-4xl font-bold text-white leading-tight mb-4">
              Let's build<br />
              something<br />
              <span className="text-purple-400">together.</span>
            </h2>
            <p className="font-mono text-sm text-white/40 leading-relaxed max-w-sm">
              I'm always open to new opportunities, collaborations,
              and interesting projects. Feel free to reach out.
            </p>
          </motion.div>

          {/* Right — links */}
          <div className="flex flex-col gap-4">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                className={`flex items-center justify-between border border-white/10 px-6 py-4 group hover:border-white/30 transition-all ${link.color}`}
                style={{ background: '#161618' }}
              >
                <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
                  {link.label}
                </span>
                <span className="font-mono text-sm text-white/60 group-hover:text-inherit transition-colors">
                  {link.value} ↗
                </span>
              </motion.a>
            ))}
          </div>

        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-24 pt-8 border-t border-white/10 flex items-center justify-between"
        >
          <span className="font-mono text-xs text-white/20">
            © 2024 Sabeen. All rights reserved.
          </span>
          <span className="font-mono text-xs text-white/20">
            Built with Next.js + Tailwind
          </span>
        </motion.div>

      </div>
    </section>
  );
}