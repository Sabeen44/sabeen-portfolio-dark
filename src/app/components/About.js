'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const journey = [
  {
    year: '2020',
    title: 'Student Affairs',
    description: 'Started my career in higher education, supporting students and developing a deep understanding of user needs.',
  },
  {
    year: '2022',
    title: 'Self-Taught',
    description: 'Discovered my passion for web development. Began teaching myself HTML, CSS, and JavaScript.',
  },
  {
    year: '2023',
    title: 'Coding Bootcamp',
    description: 'Enrolled in an intensive bootcamp, immersing myself in full-stack development — React, Node.js, and more.',
  },
  {
    year: '2024',
    title: 'Web Developer',
    description: 'Today I bring a unique perspective to every project, combining technical skills with a user-centered mindset.',
  },
];

function TimelineItem({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
      className="flex gap-6 group"
    >
      {/* Year + line */}
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-purple-400 tracking-widest whitespace-nowrap">
          {item.year}
        </span>
        <div className="w-px flex-1 bg-white/10 group-last:hidden" />
      </div>

      {/* Content */}
      <div className="pb-10">
        <h3 className="font-mono text-sm font-bold text-white mb-2">
          {item.title}
        </h3>
        <p className="font-mono text-xs text-white/40 leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="px-8 py-24" style={{ background: '#111113' }}>
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left — header + bio */}
        <div>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-10"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-purple-400 uppercase">
              04 — About
            </span>
            <div className="flex-1 h-px bg-white/10" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-mono text-3xl font-bold text-white mb-6 leading-tight"
          >
            From student affairs<br />
            to <span className="text-purple-400">web developer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-mono text-sm text-white/40 leading-relaxed"
          >
            My journey into web development started in an unexpected place.
            My background in student affairs gave me a deep understanding of
            user needs and a commitment to creating accessible, intuitive
            digital experiences.
          </motion.p>
        </div>

        {/* Right — timeline */}
        <div className="flex flex-col">
          {journey.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}