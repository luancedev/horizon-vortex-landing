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

const services = [
  {
    title: "Sitio web corporativo",
    description:
      "Presenta tu empresa con un sitio rápido, claro y fácil de actualizar.",
    features: [
      "Diseño responsive",
      "Dominio y hosting configurados",
      "Optimización básica para buscadores",
    ],
    icon: (
      <>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M11.5 3a17 17 0 0 0 0 18" />
        <path d="M12.5 3a17 17 0 0 1 0 18" />
      </>
    ),
  },
  {
    title: "Landing pages",
    description:
      "Páginas enfocadas en una sola meta: captar prospectos para tu campaña o producto.",
    features: [
      "Formulario de contacto integrado",
      "Botón directo a WhatsApp",
      "Medición de visitas y conversiones",
    ],
    icon: (
      <>
        <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <path d="M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      </>
    ),
  },
  {
    title: "Tienda en línea",
    description:
      "Vende tus productos con catálogo, carrito y pagos en una sola plataforma.",
    features: [
      "Catálogo administrable",
      "Pagos con tarjeta y transferencia",
      "Factura CFDI 4.0 incluida",
    ],
    icon: (
      <>
        <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
        <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
        <path d="M17 17h-11v-14h-2" />
        <path d="M6 5l14 1l-1 7h-13" />
      </>
    ),
  },
  {
    title: "Integración con CRM y Excel",
    description:
      "Conecta tus formularios con las herramientas que ya usas para dar seguimiento.",
    features: [
      "Envío de prospectos a tu CRM",
      "Sincronización con hojas de Excel",
      "Avisos automáticos por correo",
    ],
    icon: (
      <>
        <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z" />
        <path d="M3 10h18" />
        <path d="M10 3v18" />
      </>
    ),
  },
  {
    title: "Sistemas web a la medida",
    description:
      "Paneles, portales de clientes y flujos internos diseñados para tu operación.",
    features: [
      "Acceso por usuario y rol",
      "Reportes y exportación de datos",
      "Escalable según crezcas",
    ],
    icon: (
      <>
        <path d="M7 8l-4 4l4 4" />
        <path d="M17 8l4 4l-4 4" />
        <path d="M14 4l-4 16" />
      </>
    ),
  },
  {
    title: "Mantenimiento y soporte",
    description:
      "Mantén tu sitio seguro y actualizado sin preocuparte por lo técnico.",
    features: [
      "Actualizaciones y respaldos",
      "Cambios de contenido mensuales",
      "Atención en menos de 24 horas hábiles",
    ],
    icon: (
      <>
        <path d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06" />
        <path d="M15 19l2 2l4 -4" />
      </>
    ),
  },
];

export function Services() {
  return (
    <div id="services" className="px-6 py-16 bg-white lg:px-16">
      <section className="mx-auto max-w-7xl">
        <header className="max-w-2xl">
          <span className="block mb-4 uppercase text-neutral-700">
            Servicios
          </span>
          <h2 className="text-4xl font-medium">
            Servicios para llevar tu negocio a internet
          </h2>
          <p className="mt-4 text-neutral-600">
            Desde un sitio informativo hasta sistemas conectados a tu CRM. Elige
            lo que necesitas hoy y crece cuando estés listo.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, features, icon }) => (
            <li
              key={title}
              className="border border-guinda-200 bg-[#fef1f0] px-6 py-10 rounded-lg"
            >
              <h3 className="flex items-center gap-2 text-xl font-medium">
                <Icon>{icon}</Icon>
                <span>{title}</span>
              </h3>
              <p className="mt-4 text-base text-neutral-500">{description}</p>

              <ul className="mt-4 space-y-2 text-neutral-500">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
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
                      className="mt-0.5 shrink-0 text-guinda"
                    >
                      <path d="M5 12l5 5l10 -10" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
