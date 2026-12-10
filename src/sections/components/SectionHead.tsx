import { motion, useReducedMotion, type Variants } from "motion/react";

export function SectionHead({
  k,
  title,
  sub,
}: {
  k: string;
  title: string[];
  sub: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  const titleContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const titleLineVariants: Variants = {
    hidden: {
      y: shouldReduceMotion ? 0 : "100%",
    },
    visible: {
      y: shouldReduceMotion ? 0 : "0%",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: shouldReduceMotion ? [0, 0, 0, 0] : [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {k}
      </p>
      <motion.h2
        variants={titleContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
      >
        {title.map((line, index) => (
          <span key={index} className="block overflow-hidden">
            <motion.span variants={titleLineVariants} className="block">
              {line}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <p className="mt-4 text-lg text-muted-foreground">{sub}</p>
    </div>
  );
}
