import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SectionHead } from "./components/SectionHead";

import { Form } from "./Form";

const benefits = [
  "Sesión de 60 minutos con un consultor senior",
  "Identificación de oportunidades prioritarias",
  "Recomendaciones accionables, sin compromiso",
];

export function DiagnosticForm() {
  return (
    <section
      id="diagnostico"
      className="max-w-6xl px-6 mx-auto scroll-mt-16 py-28"
    >
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHead
            k="Solicitud de diagnóstico"
            title={["Empieza con claridad."]}
            sub="Cuéntanos sobre tu empresa y agendamos una sesión de diagnóstico sin costo."
          />
          <ul className="mt-10 space-y-4">
            {benefits.map((x) => (
              <li key={x} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15">
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="text-[10px] text-accent"
                  />
                </span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-8 border rounded-3xl bg-card shadow-xl md:p-10">
          <Form />
        </div>
      </div>
    </section>
  );
}
