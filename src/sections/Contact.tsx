import { ContactForm } from "./components/ContactForm";

export function Contact() {
  return (
    <div
      id="contact"
      className="flex flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center lg:justify-center lg:px-16 bg-guinda-50"
    >
      <section className="min-w-0 lg:flex-1 lg:max-w-2xl">
        <header>
          <span className="block mb-4 uppercase text-neutral-700">
            Contacto
          </span>
          <h2 className="text-4xl font-medium">
            Registra tu proyecto y pruébalo en vivo
          </h2>
          <p className="mt-4 text-neutral-600">
            Completa este formulario para cotizar o ponerte en contacto con
            Horizon Vertex. Al enviarlo, recibirás atención de nuestro equipo.
          </p>
        </header>

        <div className="mt-8 border border-guinda-200 bg-[#fef1f0] px-6 py-10 lg:px-15 rounded-lg">
          <h3 className="flex items-center gap-2 text-xl font-medium">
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
              className="icon icon-tabler icons-tabler-outline icon-tabler-file-invoice text-guinda"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M14 3v4a1 1 0 0 0 1 1h4" />
              <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2" />
              <path d="M9 7l1 0" />
              <path d="M9 13l6 0" />
              <path d="M13 17l2 0" />
            </svg>
            <span>Facturación SAT sin rodeos</span>
          </h3>
          <p className="mt-4 text-base text-neutral-500">
            Horizon Vertex cuenta con alta vigente ante el SAT. Todos nuestros
            desarrollos web incluyen factura CFDI 4.0 deducible para tu empresa.
          </p>
        </div>
      </section>

      <section className="min-w-0 p-8 bg-white border lg:flex-1 lg:max-w-2xl border-guinda-200 rounded-xl">
        <ContactForm />
      </section>
    </div>
  );
}
