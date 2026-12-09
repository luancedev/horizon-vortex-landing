import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function Contact() {
  return (
    <section id="contacto" className="scroll-mt-16 border-y bg-secondary py-28">
      <div className="flex flex-col max-w-6xl gap-8 p-8 mx-auto rounded-3xl bg-ink text-ink-foreground md:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h3 className="text-3xl font-black md:text-4xl">
            El primer paso es una conversación.
          </h3>
          <p className="mt-3 text-ink-foreground/80">
            Cuéntenos qué quiere mejorar en su empresa y le diremos cómo podemos
            ayudarle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#diagnostico"
            className="items-center gap-2 px-4 py-2 text-sm font-semibold transition rounded-full shadow-md bg-accent text-accent-foreground hover:opacity-90 shadow-accent sm:hidden lg:flex"
          >
            <FontAwesomeIcon icon={faEnvelope} />
            <span>Solicitar Diagnostico</span>
          </a>

          <a
            href="https://wa.me/529841173386"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2 transition-colors rounded-full outline outline-transparent hover:text-accent hover:outline-accent"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="w-4 text-accent" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
