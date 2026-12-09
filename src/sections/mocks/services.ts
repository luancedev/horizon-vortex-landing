import {
  faCompass,
  faDiagramProject,
  faMicrochip,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";

export type Service = {
  letter: string;
  icon: IconDefinition;
  title: string;
  audience: string;
  items: string[];
  href: string;
};

export const services: Service[] = [
  {
    letter: "A",
    icon: faDiagramProject,
    title: "Optimización administrativa y operativa",
    audience:
      "Para empresas cuyos procesos dependen de la costumbre más que de un método.",
    items: [
      "Análisis de procesos",
      "Identificación de ineficiencias",
      "Estandarización de procedimientos",
      "Mejora de metodologías de trabajo",
    ],
    href: "#contacto",
  },
  {
    letter: "B",
    icon: faMicrochip,
    title: "Transformación digital y sistemas tecnológicos",
    audience:
      "Para empresas con herramientas desconectadas o tareas manuales que podrían automatizarse.",
    items: [
      "Diagnóstico tecnológico",
      "Implementación de sistemas",
      "Automatización de procesos",
      "Integración de herramientas digitales",
      "Mejora de flujos de información",
    ],
    href: "#contacto",
  },
  {
    letter: "C",
    icon: faCompass,
    title: "Planeación y gestión empresarial",
    audience:
      "Para empresas que necesitan rumbo, control y seguimiento de sus objetivos.",
    items: [
      "Planeación estratégica",
      "Gestión de proyectos",
      "Control administrativo",
      "Seguimiento de indicadores",
      "Evaluación de oportunidades de crecimiento",
    ],
    href: "#contacto",
  },
];
