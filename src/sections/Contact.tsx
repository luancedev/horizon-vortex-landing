export function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    // TODO: enviar `data` a tu API, Resend, Formspree o WhatsApp.
    console.log(data);
  }

  const inputClass =
    "w-full px-4 py-3 transition-shadow border rounded-md border-guinda-200 focus:outline-none focus:ring-2 focus:ring-guinda";
  const labelClass = "font-medium text-neutral-600";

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
        <form
          onSubmit={handleSubmit}
          className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div className="flex flex-col gap-1.5">
            <label className={labelClass} htmlFor="nombre">
              Nombre Completo *
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              autoComplete="name"
              placeholder="Ej. Sofia Mendoza"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelClass} htmlFor="empresa">
              Empresa o Razón Social
            </label>
            <input
              id="empresa"
              name="empresa"
              type="text"
              autoComplete="organization"
              placeholder="Ej. Comercializadora Vertex SA"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelClass} htmlFor="correo">
              Correo Corporativo *
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              required
              autoComplete="email"
              placeholder="Ej. sofia@vertex.com.mx"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelClass} htmlFor="telefono">
              Teléfono / WhatsApp
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              autoComplete="tel"
              placeholder="Ej. +52 656 123 4567"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className={labelClass} htmlFor="detalles">
              Detalles del proyecto
            </label>
            <textarea
              id="detalles"
              name="detalles"
              rows={4}
              placeholder="Cuéntanos qué necesitas en tu sitio web y si ya usas algún CRM o plantilla de Excel."
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-neutral-600">
              Respuesta en menos de 24 horas hábiles.
            </p>
            <button
              type="submit"
              className="flex items-center justify-center gap-3 px-4 py-3 text-white rounded-lg bg-guinda"
            >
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
                className="icon icon-tabler icons-tabler-outline icon-tabler-send"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M10 14l11 -11" />
                <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
              </svg>
              <span>Enviar y vincular prospecto</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
