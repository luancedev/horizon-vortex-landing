import { faBriefcase, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, useReducedMotion, type Variants } from "motion/react";

const detalleServicios = [
  ["Equipo", "multidisciplinario"],
  ["Resultados", "medibles"],
  ["Atención", "local y remota"],
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const svgContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.25,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const container = {
    hidden: {
      opacity: 1,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const nodeAnimation: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: "easeOut",
      },
    },
  };

  const titleContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const titleLineVariants: Variants = {
    hidden: {
      y: "100%",
    },
    visible: {
      y: "0%",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const fadeInUp: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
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
      id="top"
      className="relative overflow-hidden bg-ink text-ink-foreground"
    >
      {/* Background */}
      {/* <div className="absolute inset-0 pointer-events-none grid-lines" /> */}
      <div className="absolute inset-0 pointer-events-none glow-accent" />
      <div className="absolute inset-0 pointer-events-none glow-accent-2" />

      {/* Main container */}
      <div className="relative z-10 px-6 mx-auto max-w-7xl lg:px-10">
        {/* Badge */}
        <div className="flex justify-center pt-24 sm:pt-28">
          <div className="flex items-center gap-3 px-4 py-2 text-center text-white bg-accent/20 rounded-2xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#15bcbb"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 animate-pulse motion-reduce:animate-none"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M5 7.2a2.2 2.2 0 0 1 2.2 -2.2h1a2.2 2.2 0 0 0 1.55 -.64l.7 -.7a2.2 2.2 0 0 1 3.12 0l.7 .7c.412 .41 .97 .64 1.55 .64h1a2.2 2.2 0 0 1 2.2 2.2v1c0 .58 .23 1.138 .64 1.55l.7 .7a2.2 2.2 0 0 1 0 3.12l-.7 .7a2.2 2.2 0 0 0 -.64 1.55v1a2.2 2.2 0 0 1 -2.2 2.2h-1a2.2 2.2 0 0 0 -1.55 .64l-.7 .7a2.2 2.2 0 0 1 -3.12 0l-.7 -.7a2.2 2.2 0 0 0 -1.55 -.64h-1a2.2 2.2 0 0 1 -2.2 -2.2v-1a2.2 2.2 0 0 0 -.64 -1.55l-.7 -.7a2.2 2.2 0 0 1 0 -3.12l.7 -.7a2.2 2.2 0 0 0 .64 -1.55v-1" />
              <path d="M9 12l2 2l4 -4" />
            </svg>

            <span className="text-sm">
              Consultoría empresarial y tecnológica · Playa del Carmen
            </span>
          </div>
        </div>

        {/* Contenido del Hero */}
        <div className="grid items-center grid-cols-1 gap-10 py-12 lg:grid-cols-2 lg:gap-12 lg:py-20">
          {/* Columna Izquierda */}
          <motion.div
            className="flex flex-col items-center lg:items-start"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={titleContainerVariants}
              initial="hidden"
              animate="visible"
              className="text-3xl font-bold leading-tight text-center sm:text-4xl lg:text-6xl lg:text-left"
            >
              <span className="block overflow-hidden">
                <motion.span variants={titleLineVariants} className="block">
                  Procesos claros,
                </motion.span>
              </span>

              <span className="block overflow-hidden">
                <motion.span variants={titleLineVariants} className="block">
                  sistemas conectados
                </motion.span>
              </span>

              <span className="block overflow-hidden">
                <motion.span variants={titleLineVariants} className="block">
                  y decisiones con información.
                </motion.span>
              </span>
            </motion.h1>

            <motion.p
              className="max-w-xl mt-6 text-lg leading-relaxed text-center lg:text-left text-slate-400"
              variants={fadeInUp}
            >
              Acompañamos a pequeñas y medianas empresas en México a ordenar su
              operación, integrar su tecnología y dar seguimiento a su gestión.
            </motion.p>

            {/* Bottones / Acciones */}

            <motion.div
              className="flex flex-col w-full gap-3 mt-8 sm:flex-row sm:w-auto sm:mt-10"
              variants={fadeInUp}
            >
              <a
                href="#diagnostico"
                className="inline-flex items-center justify-center gap-2 px-6 py-3  transition-colors rounded-full bg-accent text-accent-foreground outline outline-transparent hover:bg-transparent hover:outline-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <FontAwesomeIcon icon={faEnvelope} />

                <span>Solicitar diagnóstico</span>
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 transition-colors border rounded-full border-accent text-accent hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <FontAwesomeIcon icon={faBriefcase} />
                <span>Conoce los servicios</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Columna derecha - Ilsutracion animada */}
          <div className="flex items-center justify-center w-full">
            <motion.svg
              viewBox="0 -20 480 460"
              className="w-full h-auto max-w-sm lg:max-w-lg hero-svg"
              focusable="false"
              aria-hidden="true"
            >
              {/* Decorative shapes */}
              <motion.g
                initial={
                  shouldReduceMotion
                    ? { y: 0, opacity: 1 }
                    : { y: 0, opacity: 0 }
                }
                animate={
                  shouldReduceMotion
                    ? { y: 0, opacity: 1 }
                    : { y: -20, opacity: 1 }
                }
                transition={{
                  opacity: {
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : 0.7,
                  },
                  duration: 4,
                  ease: "easeInOut",
                  repeat: shouldReduceMotion ? 0 : Infinity,
                  repeatType: "reverse",
                }}
              >
                <path
                  fill="#3D55A0"
                  opacity=".20"
                  transform="translate(250 10) scale(.48)"
                  d="M0,66 C0,30 30,0 67,0 L143,0 L143,76 C143,120 180,156 227,156 L247,156 C285,156 309,180 309,216 L309,319 L232,319 C200,319 172,295 165,251 C158,210 125,184 82,184 L0,184 Z"
                />
                <path
                  fill="#FFCB84"
                  opacity=".65"
                  transform="translate(250 10) scale(.48)"
                  d="M319,0 L392,0 C430,0 459,28 459,66 L459,180 L390,180 C350,180 319,150 319,110 Z"
                />
                <path
                  fill="#FFCB84"
                  opacity=".45"
                  transform="translate(10 250) scale(.4)"
                  d="M459,291 L459,388 C459,424 430,453 392,453 L319,453 L319,358 C319,320 350,291 388,291 Z"
                />
              </motion.g>

              {/* Lineas conectas */}
              <motion.path
                initial={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  strokeDashoffset: 0,
                }}
                animate={{
                  opacity: 1,
                  strokeDashoffset: shouldReduceMotion ? 0 : -26,
                }}
                transition={{
                  opacity: {
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : 0.7,
                  },
                  strokeDashoffset: {
                    duration: 1.6,
                    ease: "linear",
                    delay: shouldReduceMotion ? 0 : 0.7,
                    repeat: shouldReduceMotion ? 0 : Infinity,
                  },
                }}
                d="M120 112 C 200 112, 200 220, 260 220 S 330 330, 380 330"
                fill="none"
                stroke="#FFCB84"
                strokeWidth="2.5"
                strokeDasharray="6 7"
              />

              {/* 3 procesos del sistema */}
              <motion.g
                variants={svgContainer}
                initial="hidden"
                animate="visible"
              >
                <g transform="translate(40 70)">
                  {/* Process node */}
                  <motion.g variants={nodeAnimation}>
                    <rect
                      width="170"
                      height="84"
                      rx="16"
                      fill="#FFFFFF"
                      stroke="#C7DAD3"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="18"
                      y="20"
                      width="44"
                      height="44"
                      rx="12"
                      fill="#063F3F"
                    />
                    <path
                      d="M30 34h20M30 42h14M30 50h20"
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <text x="76" y="40" className="node-t">
                      Proceso
                    </text>
                    <text x="76" y="60" className="node-s">
                      ordenado
                    </text>
                  </motion.g>
                </g>
                {/* System node */}
                <g transform="translate(170 180)">
                  <motion.g variants={nodeAnimation}>
                    <rect
                      width="170"
                      height="84"
                      rx="16"
                      fill="#FFFFFF"
                      stroke="#C7DAD3"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="18"
                      y="20"
                      width="44"
                      height="44"
                      rx="12"
                      fill="#3D55A0"
                    />
                    <circle
                      cx="32"
                      cy="42"
                      r="5"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                    />
                    <circle
                      cx="48"
                      cy="34"
                      r="5"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                    />
                    <circle
                      cx="48"
                      cy="50"
                      r="5"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M36.5 40l7-4M36.5 44l7 4"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                    />
                    <text x="76" y="40" className="node-t">
                      Sistema
                    </text>
                    <text x="76" y="60" className="node-s">
                      conectado
                    </text>
                  </motion.g>
                </g>
                {/* Indicator node */}
                <g transform="translate(270 292)">
                  <motion.g variants={nodeAnimation}>
                    <rect
                      width="170"
                      height="84"
                      rx="16"
                      fill="#FFFFFF"
                      stroke="#E8C99C"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="18"
                      y="20"
                      width="44"
                      height="44"
                      rx="12"
                      fill="#FFCB84"
                    />
                    <path
                      d="M29 54V44M37 54V36M45 54V40M53 54V30"
                      stroke="#063F3F"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <text x="76" y="40" className="node-t">
                      Indicador
                    </text>
                    <text x="76" y="60" className="node-s">
                      para decidir
                    </text>
                  </motion.g>
                </g>
              </motion.g>
            </motion.svg>
          </div>
        </div>

        <div className="grid max-w-3xl grid-cols-2 gap-6 pt-6 mt-12 mb-12 border-t border-ink-foreground/10 sm:grid-cols-3 sm:gap-8 lg:mt-20">
          {detalleServicios.map(([a, b]) => (
            <div key={a}>
              <dt className="text-sm text-ink-muted"> {a}</dt>
              <dt className="mt-1 text-xl italic font-display">{b}</dt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
