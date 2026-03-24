'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  {
    category: 'Frontend',
    color: 'text-purple-400',
    border: 'border-purple-400/30',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    color: 'text-green-400',
    border: 'border-green-400/30',
    items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Tools',
    color: 'text-white',
    border: 'border-white/20',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'],
  },
];

function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
      className={`border ${skill.border} p-6 flex flex-col gap-5 hover:border-opacity-80 transition-colors`}
      style={{ background: '#161618' }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3">
        <span className={`font-mono text-xs tracking-widest uppercase ${skill.color}`}>
          {skill.category}
        </span>
        <div className="flex-1 h-px bg-white/10" />
        <span className="font-mono text-xs text-white/20">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="font-mono text-xs px-3 py-1 border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors cursor-default"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Terminal prompt */}
      <div className="font-mono text-xs text-white/20 mt-auto pt-2 border-t border-white/5">
        <span className={skill.color}>&gt;</span> {skill.items.length} technologies
      </div>

    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="px-8 py-24" style={{ background: '#0E0E10' }}>
      <div className="max-w-6xl w-full mx-auto">

        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-xs tracking-[0.2em] text-purple-400 uppercase">
            02 — Skills
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} skill={skill} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}