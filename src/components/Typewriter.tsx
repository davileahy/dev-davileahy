import React, { useEffect, useMemo, useState } from 'react';

type TypewriterProps = {
  text: string | string[];
  speed?: number; // ms per character
  delay?: number; // initial delay before typing
  loop?: boolean; // whether to loop the typing (for arrays, cycles phrases)
};

const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 60, delay = 300, loop = false }) => {
  const phrases = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Typing effect
  useEffect(() => {
    let timer: number | undefined;
    const current = phrases[phraseIndex];

    if (!deleting && charIndex <= current.length) {
      timer = window.setTimeout(() => setCharIndex(c => c + 1), speed);
    } else if (deleting && charIndex >= 0) {
      timer = window.setTimeout(() => setCharIndex(c => c - 1), speed / 2);
    }

    // when finished typing a phrase
    if (!deleting && charIndex === current.length) {
      if (loop || phrases.length > 1) {
        timer = window.setTimeout(() => setDeleting(true), 900);
      } else {
        // stop cursor after a short pause
        timer = window.setTimeout(() => setShowCursor(false), 700);
      }
    }

    // when finished deleting
    if (deleting && charIndex === 0) {
      setDeleting(false);
      setPhraseIndex(i => (i + 1) % phrases.length);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [charIndex, deleting, phrases, phraseIndex, speed, loop]);

  // cursor blink
  useEffect(() => {
    const id = window.setInterval(() => setShowCursor(s => !s), 530);
    return () => clearInterval(id);
  }, []);

  // initial delay
  useEffect(() => {
    if (delay) {
      const id = window.setTimeout(() => setCharIndex(0), delay);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [delay]);

  const current = phrases[phraseIndex] ?? '';

  return (
    <>
      <span aria-live="polite">{current.slice(0, Math.max(0, charIndex))}</span>
      {showCursor && <span aria-hidden style={{ display: 'inline-block', width: 10, marginLeft: 6 }}>|</span>}
    </>
  );
};

export default Typewriter;
