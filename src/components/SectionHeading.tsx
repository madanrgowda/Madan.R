import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  title,
  highlight,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#202D1F] sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && <span className="text-[#2E5B30]">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[#545A4B] sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
