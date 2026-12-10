import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SectionHead } from "./components/SectionHead";
import { services } from "./mocks/services";

import { motion, useReducedMotion, type Variants } from "motion/react";

export function Services() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const serviceVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="servicios"
      className="scroll-mt-16 border-y bg-secondary py-28"
    >
      <div className="max-w-6xl px-6 mx-auto">
        <SectionHead
          k="Servicios"
          title={["Una sola firma para negocio y tecnología."]}
          sub="Tres líneas de consultoría, un mismo objetivo: que su empresa funcione mejor."
        />

        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.1, once: true }}
          className="mt-12 border-t border-muted-foreground/20"
        >
          {services.map(({ letter, icon, title, audience, items }) => (
            <motion.li
              variants={serviceVariants}
              key={title}
              className="relative transition-colors border-b group border-muted-foreground/20 hover:bg-background/60 focus-within:bg-background/60"
            >
              <div className="grid gap-x-10 gap-y-6 px-2 py-10 md:px-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:py-12">
                <div className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="w-10 font-serif text-4xl italic leading-none text-neutral-400 shrink-0"
                  >
                    {letter}
                  </span>
                  <div>
                    <FontAwesomeIcon
                      icon={icon}
                      className="text-lg text-accent"
                    />
                    <h3 className="mt-2 text-2xl font-medium tracking-tight text-balance lg:text-3xl">
                      {title}
                    </h3>
                  </div>
                </div>

                {/* Detalle */}
                <div className="flex flex-col">
                  <p className="text-base italic text-neutral-500 text-pretty">
                    {audience}
                  </p>

                  <ul className="flex flex-wrap gap-2 mt-5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 px-3 py-1 text-sm border rounded-full bg-background border-muted-foreground/20"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="shrink-0 text-guinda"
                        >
                          <path d="M5 12l5 5l10 -10" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#diagnostico"
                    className="inline-flex items-center gap-2 mt-6 font-semibold transition-colors w-fit text-indigo-700 hover:text-guinda focus-visible:outline-none after:absolute after:inset-0"
                  >
                    Solicitar información sobre este servicio
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
