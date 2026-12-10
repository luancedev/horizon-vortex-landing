import {
  faArrowTrendDown,
  faChartLine,
  faCircleNodes,
  faDatabase,
  faDiagramProject,
  faUsersRays,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SectionHead } from "./components/SectionHead";

const problems = [
  {
    icon: faArrowTrendDown,
    t: "Crecimiento estancado",
    d: "Las ventas no escalan aunque el esfuerzo del equipo aumenta.",
  },
  {
    icon: faDiagramProject,
    t: "Procesos manuales",
    d: "Hojas de cálculo, retrabajo y tareas repetitivas que consumen horas.",
  },
  {
    icon: faDatabase,
    t: "Datos dispersos",
    d: "Decisiones a ciegas porque la información vive en sistemas aislados.",
  },
  {
    icon: faCircleNodes,
    t: "Riesgo tecnológico",
    d: "Sistemas obsoletos, poca seguridad y dependencia de una sola persona.",
  },
  {
    icon: faUsersRays,
    t: "Equipos desalineados",
    d: "Roles poco claros y objetivos que no se traducen en resultados.",
  },
  {
    icon: faChartLine,
    t: "Márgenes bajo presión",
    d: "Costos operativos que crecen más rápido que los ingresos.",
  },
];

export function About() {
  return (
    <section id="about" className="max-w-6xl px-6 mx-auto scroll-mt-16 py-28">
      <div className="max-w-3xl min-w-0 lg:flex-1 ">
        <SectionHead
          k="Problemas que resolvemos"
          title={[
            "Problemas que resolvemos Lo que frena a tu empresa, lo convertimos en ventaja.",
          ]}
          sub="Si te identificas con alguno de estos retos, podemos ayudarte."
        />
      </div>

      <div className="grid gap-px mt-16 overflow-hidden border rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-3">
        {problems.map(({ icon: I, t, d }) => (
          <div
            key={t}
            className="p-8 transition-colors bg-background hover:bg-card"
          >
            <FontAwesomeIcon className="size-6 text-accent" icon={I} />
            <h3 className="mt-6 text-lg font-semibold">{t}</h3>
            <p className="mt-2 font-light text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
