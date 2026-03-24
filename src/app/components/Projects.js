'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    number: '01',
    title: 'Project One',
    description: 'A brief description of what this project does, the problem it solves, and who it is for.',
    tags: ['React', 'Node.js', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    number: '02',
    title: 'Project Two',
    description: 'A brief description of what this project does, the problem it solves, and who it is for.',
    tags: ['Next.js', 'Tailwind CSS', 'MySQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    number: '03',
    title: 'Project Three',
    description: 'A brief description of what this project does, the problem it solves, and who it is for.',
    tags: ['JavaScript', 'Express', 'REST API'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
      className="border border-white/10 p-6 flex flex-col gap-4 hover:border-purple-400/40 transition-all group"
      style={{ background: '#161618' }}
    >

      {/* Top row — number + links */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-white/20 tracking-widest">
          {project.number}
        </span>
        <div className="flex gap-4">
          <a
            href={project.githubUrl}
            className="font-mono text-xs text-white/30 hover:text-purple-400 tracking-widest uppercase transition-colors"
          >
            GitHub
          </a>
          <a
            href={project.liveUrl}
            className="font-mono text-xs text-white/30 hover:text-green-400 tracking-widest uppercase transition-colors"
          >
            Live ↗
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/5 group-hover:bg-purple-400/20 transition-colors" />

      {/* Title */}
      <h3 className="font-mono text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="font-mono text-sm text-white/40 leading-relaxed">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-3 py-1 border border-white/10 text-white/40"
          >
            {tag}
          </span>
        ))}
      </div>

    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="px-8 py-24" style={{ background: '#0E0E10' }}>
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
            03 — Projects
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}