import { SectionHead } from "./components/SectionHead";
import { useState } from "react";

import { motion, useReducedMotion } from "motion/react";

const faqs = [
  [
    "¿Cuánto cuesta el diagnóstico?",
    "La primera sesión de diagnóstico no tiene costo. Después te presentamos una propuesta con alcance e inversión claros antes de iniciar cualquier proyecto.",
  ],
  [
    "¿Trabajan solo con empresas en Playa del Carmen?",
    "Nuestra base está en Playa del Carmen y atendemos presencialmente en la Riviera Maya. También trabajamos de forma remota con empresas de todo México.",
  ],
  [
    "¿Qué tamaño de empresa atienden?",
    "Principalmente pymes y empresas en crecimiento de turismo, hotelería, inmobiliario, comercio y servicios profesionales.",
  ],
  [
    "¿Cuánto dura un proyecto típico?",
    "Depende del alcance: un diagnóstico toma de 2 a 3 semanas y una implementación suele ir de 2 a 6 meses, siempre por fases.",
  ],
  [
    "¿Necesito cambiar todos mis sistemas?",
    "No. Primero aprovechamos lo que ya funciona y solo recomendamos cambios cuando el retorno es claro.",
  ],
  [
    "¿Cómo protegen la información de mi empresa?",
    "Firmamos acuerdos de confidencialidad y aplicamos buenas prácticas de seguridad en el manejo de datos y accesos.",
  ],
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0); // 0 = primero abierto; null = todos cerrados
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="preguntas"
      className="border-t scroll-mt-16 bg-secondary py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.5fr]">
        <SectionHead
          k="Preguntas frecuentes"
          title={["Resolvemos tus dudas."]}
          sub="¿No encuentras tu respuesta? Escríbenos en el formulario."
        />
        <div className="w-full">
          <div className="w-full divide-y border-y">
            {faqs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div key={q} className="border-b">
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex items-center justify-between w-full gap-4 py-5 font-medium text-left transition-colors hover:text-accent"
                    >
                      {q}
                      <span
                        aria-hidden="true"
                        className={`text-2xl leading-none transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.3,
                      ease: "easeOut",
                    }}
                    className="overflow-hidden"
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-neutral-500">{a}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
