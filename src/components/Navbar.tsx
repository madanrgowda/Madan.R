import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { WHAT_I_BRING, CORE_TECHNOLOGIES, PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function downloadPortfolioResume() {
  const resumeText = [
    `${PROFILE.name} — ${PROFILE.title}`,
    `Experience: ${PROFILE.experienceYears} Years`,
    `Email: ${PROFILE.email}`,
    `LinkedIn: ${PROFILE.linkedin}`,
    `GitHub: ${PROFILE.github}`,
    '',
    'PROFESSIONAL SUMMARY',
    PROFILE.summary,
    '',
    'CORE TECHNOLOGIES',
    CORE_TECHNOLOGIES.map((t) => `- ${t}`).join('\n'),
    '',
    'WHAT I BRING TO THE TABLE',
    WHAT_I_BRING.map((c) => `- ${c.title}: ${c.description}`).join('\n'),
  ].join('\n');

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Madan_R_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sectionIds = NAV_ITEMS.map((item) => item.id);
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY >= top - 160) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-3 z-50 px-6 pt-3 lg:px-10">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border border-[#D7DDC9] bg-[#FFFFFF]/98 backdrop-blur-xl shadow-[0_12px_32px_-12px_rgba(32,45,31,0.16)]'
            : 'border border-[#E6E3D8] bg-[#FFFFFF]/96 backdrop-blur-md shadow-[0_6px_20px_-10px_rgba(32,45,31,0.08)]'
        }`}
      >
        <a
          href="#hero"
          className="group flex items-center text-lg font-bold tracking-tight text-[#202D1F]"
        >
          <span className="font-display text-xl tracking-tight text-[#202D1F] transition-colors group-hover:text-[#2E5B30]">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'font-semibold text-[#202D1F]' : 'text-[#545A4B] hover:text-[#202D1F]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-[#EBEDDE]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={downloadPortfolioResume}
            className="btn-modern-primary hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D7DDC9] bg-white text-[#202D1F] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#D7DDC9] bg-[#FDFBF6]/95 shadow-lg backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#545A4B] transition-colors hover:bg-[#EBEDDE] hover:text-[#202D1F]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  downloadPortfolioResume();
                  setMobileOpen(false);
                }}
                className="btn-modern-primary mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
