import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-20 border-t border-[#D7DDC9]/70 bg-[#FDFBF6]/75 pt-8 pb-20 backdrop-blur-md xl:py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#545A4B] sm:flex-row lg:px-10">
        <p>
          © {year} <span className="font-bold text-[#202D1F]">{PROFILE.name}</span> · Built with
          React, TypeScript, Tailwind CSS &amp; Framer Motion
        </p>
        <a href="#hero" className="font-semibold text-[#2E5B30] transition-colors hover:text-[#202D1F]">
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
}
