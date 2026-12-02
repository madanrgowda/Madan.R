import { motion } from 'framer-motion';
import { Building2, Gauge, Layers, Network, Workflow } from 'lucide-react';
import { WHAT_I_BRING, type WhatIBringItem } from '../data/portfolioData';
import './AboutSkills.css';

const ICON_MAP: Record<WhatIBringItem['iconName'], typeof Building2> = {
  Building2,
  Gauge,
  Network,
  Workflow,
  Layers,
};

export function WhatIBring() {
  return (
    <section id="what-i-bring" className="relative z-20 py-8 lg:py-11">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#202D1F] sm:text-4xl">
            What I Bring to the <span className="text-[#2E5B30]">Table</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#545A4B] sm:text-base">
            Focused engineering value across architecture, system integrations, automation, and reliable delivery.
          </p>
        </motion.div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WHAT_I_BRING.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 34, rotateX: 8, scale: 0.94, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 1100 }}
                whileTap={{ scale: 0.985 }}
                className="bring-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBEDDE] text-[#2E5B30]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold leading-snug text-[#202D1F]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#545A4B]">{item.description}</p>
                </div>

                <div className="mt-4 border-t border-[#EBEDDE] pt-3">
                  <span className="inline-block rounded-full bg-[#EBEDDE] px-2.5 py-0.5 text-[10px] font-bold text-[#2E5B30]">
                    {item.highlight}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
