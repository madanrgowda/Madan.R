import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Layers,
  Mail,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { HeroBackground } from './HeroBackground';
import { AnimatedPortrait } from './AnimatedPortrait';

const HERO_METRICS = [
  { icon: Briefcase, value: '3.5+', label: 'Years Experience' },
  { icon: Layers, value: '15+', label: 'Technologies' },
  { icon: Award, value: 'Enterprise', label: 'Business Apps' },
  { icon: Sparkles, value: 'Always', label: 'Learning & AI' },
];

const CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Three-plane cinematic depth parallax
  const textY = useTransform(smoothScroll, [0, 1], [0, 22]);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, 48]);
  const pillsY = useTransform(smoothScroll, [0, 1], [0, -18]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.86]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative pt-8 pb-10 sm:pt-10 lg:pt-12 lg:pb-12"
    >
      <HeroBackground />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left Narrative with Cinematic Title-Sequence Reveal */}
          <motion.div style={{ y: textY }} className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D7DDC9] bg-[#F9F6EE] px-4 py-1.5 text-sm font-medium text-[#202D1F] shadow-2xs"
            >
              <span aria-hidden="true">👋</span>
              <span>Hello, I&apos;m</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.1, ease: CINEMATIC_EASE }}
              className="font-display text-5xl leading-[1.04] font-bold tracking-tight text-[#202D1F] sm:text-6xl lg:text-[4.35rem]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.2, ease: CINEMATIC_EASE }}
              className="mt-3 text-xl font-bold text-[#2E5B30] sm:text-2xl"
            >
              Power Platform &amp; Full Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.3, ease: CINEMATIC_EASE }}
              className="mt-5 max-w-xl border-l-2 border-[#9FB090] pl-4 text-base leading-relaxed text-[#545A4B] sm:text-[1.04rem]"
            >
              I design and build scalable business solutions using Microsoft Power Platform, Azure and modern web technologies, focused on automation, productivity and real business impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.4, ease: CINEMATIC_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#experience"
                className="btn-modern-primary group inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <Rocket className="h-4 w-4 text-[#D7DDC9] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Explore Experience
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="btn-modern-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <Mail className="h-4 w-4 text-[#2E5B30]" />
                Contact Me
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="btn-modern-secondary inline-flex h-11 w-11 items-center justify-center rounded-xl p-2"
                >
                  <img src="/icons/linkedin.png" alt="LinkedIn" className="h-5 w-5 object-contain" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="btn-modern-secondary inline-flex h-11 w-11 items-center justify-center rounded-xl p-2"
                >
                  <img src="/icons/github.png" alt="GitHub" className="h-5 w-5 object-contain" />
                </a>
              </div>
            </motion.div>

            {/* 4 Mini Stat Cards with Staggered Entrance */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HERO_METRICS.map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 18, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.48 + idx * 0.07,
                      ease: CINEMATIC_EASE,
                    }}
                    className="modern-card modern-card-hover rounded-2xl px-3.5 py-3.5 text-center"
                  >
                    <div className="flex items-center justify-center gap-1.5">
                      <Icon className="h-4 w-4 text-[#2E5B30]" />
                      <span className="text-lg font-bold text-[#202D1F]">{metric.value}</span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-[#545A4B]">{metric.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Framed Portrait + 3 Floating Stack Pills */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: CINEMATIC_EASE }}
            style={{ y: portraitY }}
            className="relative lg:col-span-6"
          >
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-end">
              {/* Tilted Pale Sage Portrait Frame */}
              <div className="relative mx-auto w-72 sm:mx-0 sm:w-[19.5rem]">
                {/* Decorative Dots Grid */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 -left-6 grid grid-cols-4 gap-2 opacity-60"
                >
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#9FB090]" />
                  ))}
                </div>

                {/* Soft Rotated Pale Sage Card Backing */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: [4, 5.2, 4] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-[28px] bg-[#D7DDC9]"
                />

                {/* Crisp Animated Pieces Portrait Card */}
                <div className="relative z-10 overflow-hidden rounded-[26px] border-2 border-[#FFFFFF] bg-[#EBEDDE] shadow-[0_28px_60px_-16px_rgba(32,45,31,0.26)]">
                  <AnimatedPortrait />
                </div>

                {/* Annotation Note + Curved Arrow */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.65, ease: CINEMATIC_EASE }}
                  className="pointer-events-none absolute -top-8 -right-4 hidden text-center sm:block"
                >
                  <p className="-rotate-6 font-display text-xs font-semibold text-[#545A4B] italic">
                    Power Platform
                    <br />
                    Developer
                  </p>
                  <svg className="mx-auto mt-1 h-7 w-7 text-[#545A4B]" viewBox="0 0 32 32" fill="none">
                    <path
                      d="M24 4C22 14 16 20 8 23M8 23L13 19M8 23L13 26"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>

              {/* 3 Stacked Capability Pills with Counter-Depth Parallax */}
              <motion.div
                style={{ y: pillsY }}
                className="flex w-full flex-col gap-3.5 sm:w-48"
              >
                {[
                  {
                    title: 'Microsoft',
                    sub: 'Power Platform',
                    img: '/icons/power-apps.png',
                    delay: 0.36,
                  },
                  {
                    title: 'Azure',
                    sub: 'Cloud',
                    img: '/icons/azure.png',
                    delay: 0.45,
                  },
                ].map((pill) => (
                  <motion.div
                    key={pill.sub}
                    initial={{ opacity: 0, x: 24, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: pill.delay, ease: CINEMATIC_EASE }}
                    whileHover={{ x: 5 }}
                    className="modern-card modern-card-hover flex items-center gap-3.5 rounded-2xl px-4 py-3.5"
                  >
                    <img
                      src={pill.img}
                      alt={`${pill.title} ${pill.sub}`}
                      className="h-8 w-8 shrink-0 object-contain"
                    />
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-[#202D1F]">{pill.title}</p>
                      <p className="text-xs font-medium text-[#545A4B]">{pill.sub}</p>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: 24, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 0.54, ease: CINEMATIC_EASE }}
                  whileHover={{ x: 5 }}
                  className="modern-card modern-card-hover flex items-center gap-3.5 rounded-2xl px-4 py-3.5"
                >
                  <img
                    src="/icons/react.png"
                    alt="Full Stack Development"
                    className="h-8 w-8 shrink-0 object-contain"
                  />
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-[#202D1F]">Full Stack</p>
                    <p className="text-xs font-medium text-[#545A4B]">Development</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
