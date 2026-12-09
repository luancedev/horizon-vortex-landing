import { useState, type FormEvent, type ChangeEvent } from "react";
import { faArrowRight, faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SectionHead } from "./components/SectionHead";
import { services } from "./mocks/services";

const ENDPOINT = "api";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const empty: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const fieldCls =
  "w-full rounded-xl border border-muted-foreground/30 bg-background px-4 py-3 text-base outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-500";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: FormState) {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (f.name.trim().length < 2) e.name = "Escribe tu nombre completo.";
  if (f.company.trim().length < 2)
    e.company = "Escribe el nombre de tu empresa.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Escribe un correo válido.";
  if (!f.service) e.service = "Selecciona un área de interés.";
  if (f.message.trim().length < 10)
    e.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  return e;
}

const benefits = [
  "Sesión de 60 minutos con un consultor senior",
  "Identificación de oportunidades prioritarias",
  "Recomendaciones accionables, sin compromiso",
];

export function DiagnosticForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set =
    (k: keyof FormState) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    // Honeypot anti-spam: un bot llenaría este campo oculto
    const honey = new FormData(e.currentTarget).get("website");
    if (honey) return;

    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setPending(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("request failed");
      setSent(true);
      setForm(empty);
    } catch {
      setSubmitError("No pudimos enviar tu solicitud. Intenta de nuevo.");
    } finally {
      setPending(false);
    }
  };

  const fieldProps = (k: keyof FormState) => ({
    id: k,
    name: k,
    value: form[k],
    onChange: set(k),
    className: fieldCls,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-xs text-red-600">
        {errors[k]}
      </p>
    ) : null;

  const labelCls = "mb-1.5 block text-sm font-medium";

  return (
    <section
      id="diagnostico"
      className="max-w-6xl px-6 mx-auto scroll-mt-16 py-28"
    >
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHead
            k="Solicitud de diagnóstico"
            title="Empieza con claridad."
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
          {sent ? (
            <div
              role="status"
              className="flex min-h-105 flex-col items-center justify-center text-center"
            >
              <span className="grid rounded-full size-14 place-items-center bg-accent/15">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-xl text-accent"
                />
              </span>
              <h3 className="mt-6 text-2xl font-semibold">
                ¡Solicitud recibida!
              </h3>
              <p className="max-w-sm mt-2 text-muted-foreground">
                Gracias por contactarnos. Nos pondremos en contacto contigo para
                agendar tu diagnóstico.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-8 text-sm font-medium underline underline-offset-4"
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="grid gap-5 sm:grid-cols-2"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label htmlFor="name" className={labelCls}>
                  Nombre completo
                </label>
                <input
                  {...fieldProps("name")}
                  autoComplete="name"
                  maxLength={100}
                />
                {err("name")}
              </div>

              <div>
                <label htmlFor="company" className={labelCls}>
                  Empresa
                </label>
                <input
                  {...fieldProps("company")}
                  autoComplete="organization"
                  maxLength={120}
                />
                {err("company")}
              </div>

              <div>
                <label htmlFor="email" className={labelCls}>
                  Correo
                </label>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                />
                {err("email")}
              </div>

              <div>
                <label htmlFor="phone" className={labelCls}>
                  Teléfono{" "}
                  <span className="text-muted-foreground">(opcional)</span>
                </label>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="service" className={labelCls}>
                  Área de interés
                </label>
                <select {...fieldProps("service")}>
                  <option value="">Selecciona una opción</option>
                  {services.map((s) => (
                    <option key={s.letter} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="No estoy seguro">No estoy seguro</option>
                </select>
                {err("service")}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className={labelCls}>
                  ¿Cuál es tu principal reto?
                </label>
                <textarea
                  {...fieldProps("message")}
                  rows={4}
                  maxLength={1500}
                />
                {err("message")}
              </div>

              {submitError && (
                <p role="alert" className="text-sm text-red-600 sm:col-span-2">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60 sm:col-span-2"
              >
                {pending ? "Enviando…" : "Solicitar diagnóstico"}
                <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
