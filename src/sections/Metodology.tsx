import { motion, type Variants, useReducedMotion } from "motion/react";

const steps = [
  {
    t: "Diagnóstico",
    d: "Entrevistas, análisis de datos y revisión de sistemas para entender dónde estás.",
    w: "Semana 1–2",
  },
  {
    t: "Diseño",
    d: "Hoja de ruta priorizada con impacto, inversión y tiempos claros.",
    w: "Semana 3",
  },
  {
    t: "Implementación",
    d: "Ejecutamos junto a tu equipo, por fases y con entregables medibles.",
    w: "Semana 4+",
  },
  {
    t: "Medición",
    d: "Seguimiento de indicadores y mejora continua hasta lograr el objetivo.",
    w: "Continuo",
  },
];

export function Metodology() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.18,
      },
    },
  };

  const stepVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut",
      },
    },
  };
  return (
    <section
      id="metodologia"
      className="scroll-mt-16 bg-ink py-28 text-ink-foreground"
    >
      <div className="max-w-6xl px-6 mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Metodología
        </p>
        <h2 className="max-w-2xl mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Cuatro fases.{" "}
          <span className="italic font-normal font-display">
            Cero improvisación.
          </span>
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 mt-16 md:grid-cols-4"
        >
          {steps.map((s, i) => (
            <motion.div
              variants={stepVariants}
              key={s.t}
              className="relative border rounded-2xl border-ink-foreground/10 bg-ink-foreground/3 p-7 transition-all hover:shadow-2xl hover:shadow-accent/50 step-card"
            >
              <div className="flex items-center justify-between">
                <span className="grid text-lg italic border rounded-full size-10 place-items-center border-accent/40 font-display text-accent">
                  {i + 1}
                </span>
                <span className="text-xs text-ink-muted">{s.w}</span>
              </div>
              <h3 className="mt-8 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {s.d}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
