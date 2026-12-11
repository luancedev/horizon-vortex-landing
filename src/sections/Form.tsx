import { useState, type FormEvent } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightDots,
  faExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons/faCircleCheck";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const HUBSPOT_ENDPOINT = import.meta.env.VITE_HUBSPOT_ENDPOINT;

const classInput =
  "w-full border border-input bg-background rounded-lg px-4 py-3 text-sm outline-hidden transition focus:border-accent focus:ring-2 focus:ring-ring/50";

type FormState = {
  firstname: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

const initialForm: FormState = {
  firstname: "",
  company: "",
  email: "",
  phone: "",
  message: "",
};

export function Form() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [isPending, setIsPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const shouldReduceMotion = useReducedMotion();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    if (!HUBSPOT_ENDPOINT) {
      setSubmitError("No se encontro la configuracion de envios");
      return;
    }

    try {
      setIsPending(true);

      const response = await fetch(HUBSPOT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: Object.entries(form).map(([name, value]) => ({
            name,
            value: value.trim(),
          })),
          context: {
            pageUri: window.location.href,
            pageName: document.title,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Error:", errorData);
        throw new Error("No fue posible enviar tu solicitud");
      }

      setSent(true);
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Ocurrio un error al enviar tu solicitud",
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <motion.div layout>
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 15,
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            key="success"
            className="py-12 text-center animate-fade-in"
            role="status"
          >
            <FontAwesomeIcon
              icon={faCircleCheck}
              size="3x"
              className="text-accent mb-5"
            />
            <h3 className="text-2xl font-semibold">¡Solicitud enviada!</h3>
            <p className="mt-2 text-muted-foreground">
              Gracias por contactarnos. Nos pondremos en contacto contigo.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 underline underline-offset-4 transition-colors cursor-pointer hover:text-accent"
            >
              Enviar otra solicitud
            </button>

            <div className="flex items-center  text-center justify-center pt-5 mt-10 gap-1 border-t border-border/50">
              <FontAwesomeIcon icon={faExclamation} />
              Si es urgente
              <a
                href="https://wa.me/529841173386"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:underline hover:text-accent"
              >
                Escribenos por Whatsapp
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 15,
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            key="form"
          >
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstname"
                  className="text-sm font-light block mb-1.5"
                >
                  Nombre Completo <span className="text-red-700">*</span>
                </label>
                <input
                  type="text"
                  id="firstname"
                  name="firstname"
                  required
                  maxLength={100}
                  value={form.firstname}
                  onChange={handleChange}
                  className={classInput}
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="text-sm font-light block mb-1.5"
                >
                  Empresa <span className="text-red-700">*</span>
                </label>
                <input
                  name="company"
                  id="company"
                  type="text"
                  required
                  maxLength={120}
                  value={form.company}
                  onChange={handleChange}
                  className={classInput}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-light block mb-1.5"
                >
                  Correo <span className="text-red-700">*</span>
                </label>
                <input
                  name="email"
                  id="email"
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={handleChange}
                  className={classInput}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-sm font-light block mb-1.5"
                >
                  Telefono{" "}
                  <span className="text-muted-foreground text-xs">
                    (opcional)
                  </span>
                </label>
                <input
                  name="phone"
                  id="phone"
                  type="tel"
                  maxLength={30}
                  value={form.phone}
                  onChange={handleChange}
                  className={classInput}
                  placeholder="10 digitos"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium"
                >
                  ¿Cuál es tu principal reto?
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className={classInput}
                  maxLength={1500}
                />
              </div>

              {submitError && (
                <p role="alert" className="text-sm text-red-600 sm:col-span-2">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60 sm:col-span-2"
              >
                {isPending ? "Enviando…" : "Solicitar diagnóstico"}
                <FontAwesomeIcon icon={faArrowUpRightDots} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
