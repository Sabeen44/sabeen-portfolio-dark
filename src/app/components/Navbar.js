'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 border-b border-white/10"
      style={{ background: 'rgba(14, 14, 16, 0.85)', backdropFilter: 'blur(12px)' }}>

      {/* Logo / Name */}
      <Link href="/" className="font-mono text-white text-lg tracking-widest hover:text-purple-400 transition-colors">
        sabeen<span className="text-purple-400">.</span>
      </Link>

      {/* Nav Links */}
      <ul className="flex gap-8 list-none">
        {['Projects', 'Skills', 'About', 'Resume'].map((item) => (
          <li key={item}>
            <Link
              href={`#${item.toLowerCase()}`}
              className="font-mono text-sm tracking-widest text-white/50 hover:text-white transition-colors uppercase"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

    </nav>
  );
}