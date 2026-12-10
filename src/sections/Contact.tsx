import { motion, useReducedMotion } from "motion/react";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const baseButton =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contacto" className="scroll-mt-16 border-y bg-secondary py-28">
      <motion.div
        className="flex flex-col max-w-6xl gap-8 p-8 mx-auto rounded-3xl bg-ink text-ink-foreground md:p-12 lg:flex-row lg:items-center lg:justify-between"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-xl">
          <h2 className="text-3xl font-black md:text-4xl">
            El primer paso es una conversación.
          </h2>
          <p className="mt-3 text-ink-foreground/80">
            Cuéntenos qué quiere mejorar en su empresa y le diremos cómo podemos
            ayudarle.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#diagnostico"
            className={`${baseButton} group bg-accent text-accent-foreground shadow-lg shadow-accent/30 hover:opacity-90`}
          >
            <span>Solicitar diagnóstico</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </a>

          <a
            href="https://wa.me/529841173386"
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseButton} border border-white/20 hover:border-accent hover:text-accent`}
          >
            <FontAwesomeIcon
              icon={faWhatsapp}
              aria-hidden="true"
              className="w-4 text-accent"
            />
            <span>Escribir por WhatsApp</span>
            <span className="sr-only">(abre en otra pestaña)</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
