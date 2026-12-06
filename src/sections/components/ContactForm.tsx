import { useState, type FormEvent } from "react";
import { ContactModal } from "./modalForm";

export type ContactFormData = Record<string, string>;

type ContactFormProps = {
  onSubmitted?: (data: ContactFormData) => void;
};

export function ContactForm({ onSubmitted }: ContactFormProps) {
  const [open, setOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as ContactFormData;

    // TODO: enviar `data` a tu API, Resend, Formspree o WhatsApp.
    console.log(data);

    form.reset();
    onSubmitted?.(data);
  }

  const inputClass =
    "w-full px-4 py-3 transition-shadow border rounded-md border-guinda-200 focus:outline-none focus:ring-2 focus:ring-guinda";
  const labelClass = "font-medium text-neutral-600";

  return (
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
          onClick={() => setOpen(true)}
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
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </form>
  );
}
