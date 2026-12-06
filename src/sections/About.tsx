import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-guinda"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      {children}
    </svg>
  );
}

const highlights = [
  {
    title: "Entrega llave en mano",
    description:
      "Recibes el sitio publicado, con tu dominio configurado y los formularios funcionando.",
    icon: (
      <>
        <path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3" />
        <path d="M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3" />
        <path d="M15 9m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
      </>
    ),
  },
  {
    title: "Soporte en México",
    description:
      "Atención en español y en tu horario, con respuesta de un equipo que conoce tu proyecto.",
    icon: (
      <>
        <path d="M4 14v-3a8 8 0 1 1 16 0v3" />
        <path d="M18 19c0 1.657 -2.686 3 -6 3" />
        <path d="M4 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3z" />
        <path d="M15 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3z" />
      </>
    ),
  },
];

export function About() {
  return (
    <div
      id="about"
      className="flex flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center lg:justify-center lg:px-16 bg-guinda-50"
    >
      <section className="min-w-0 lg:flex-1 lg:max-w-2xl">
        <header>
          <span className="block mb-4 uppercase text-neutral-700">
            Nosotros
          </span>
          <h2 className="text-4xl font-medium">
            Soluciones web a la medida de tu operación
          </h2>
          <p className="mt-4 text-neutral-600">
            Cada proyecto incluye arquitectura responsive, dominio configurado y
            formularios listos para enviar prospectos a tus herramientas.
          </p>
        </header>
      </section>

      <section className="min-w-0 lg:flex-1 lg:max-w-2xl">
        <ul className="grid gap-4">
          {highlights.map(({ title, description, icon }) => (
            <li
              key={title}
              className="border border-guinda-200 bg-[#fef1f0] px-6 py-10 lg:px-15 rounded-lg"
            >
              <h3 className="flex items-center gap-2 text-xl font-medium">
                <Icon>{icon}</Icon>
                <span>{title}</span>
              </h3>
              <p className="mt-4 text-base text-neutral-500">{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
