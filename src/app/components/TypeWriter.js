'use client';

import { useState, useEffect } from 'react';

export default function TypeWriter({ words, speed = 80, pause = 1500 }) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        // Typing forward
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);

        if (charIndex + 1 === current.length) {
          // Finished typing — pause then delete
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        // Deleting
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);

        if (charIndex - 1 === 0) {
          // Finished deleting — move to next word
          setDeleting(false);
          setWordIndex((w) => (w + 1) % words.length);
        }
      }
    }, deleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return (
    <span>
      {displayed}
      <span className="animate-pulse text-purple-400">_</span>
    </span>
  );
}