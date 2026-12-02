import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CHAPTERS = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'what-i-bring', label: 'Value' },
  { id: 'experience', label: 'Journey' },
  { id: 'goals', label: 'Goals' },
  { id: 'contact', label: 'Contact' },
];

export function ChapterNav() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      let current = 'hero';
      const triggerOffset = Math.min(260, Math.round(window.innerHeight * 0.35));
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY >= top - triggerOffset) {
            current = ch.id;
          }
        }
      }
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeChapter = CHAPTERS.find((c) => c.id === active) ?? CHAPTERS[0];

  return (
    <>
      {/* Desktop vertical right-edge chapter dots */}
      <aside
        aria-label="Section Chapters"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {CHAPTERS.map((ch) => {
          const isActive = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              aria-label={`Jump to ${ch.label}`}
              className="group flex items-center gap-2.5"
            >
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 bg-[#2E5B30] text-white opacity-100 shadow-xs'
                    : 'translate-x-2 bg-[#F9F6EE] text-[#545A4B] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {ch.label}
              </span>
              <motion.span
                animate={{
                  scale: isActive ? 1.35 : 1,
                  backgroundColor: isActive ? '#2E5B30' : '#9FB090',
                }}
                transition={{ duration: 0.25 }}
                className="h-2.5 w-2.5 rounded-full border border-white/80 shadow-xs"
              />
            </a>
          );
        })}
      </aside>

      {/* Mobile & tablet floating cinematic chapter HUD */}
      <nav
        aria-label="Mobile Section Chapters"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#D7DDC9]/90 bg-[#FDFBF6]/92 px-3.5 py-2 shadow-[0_14px_34px_-10px_rgba(32,45,31,0.24)] backdrop-blur-xl xl:hidden"
      >
        <span className="min-w-[4.25rem] rounded-full bg-[#2E5B30] px-2.5 py-0.5 text-center text-[10px] font-bold tracking-wider text-white uppercase">
          {activeChapter.label}
        </span>

        <div className="flex items-center gap-1.5">
          {CHAPTERS.map((ch) => {
            const isActive = active === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                aria-label={`Jump to ${ch.label}`}
                className="flex h-5 w-4 items-center justify-center"
              >
                <motion.span
                  animate={{
                    scale: isActive ? 1.35 : 1,
                    backgroundColor: isActive ? '#2E5B30' : '#9FB090',
                  }}
                  transition={{ duration: 0.25 }}
                  className="h-2 w-2 rounded-full"
                />
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
