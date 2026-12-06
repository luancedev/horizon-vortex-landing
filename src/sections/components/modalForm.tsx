import type { MouseEvent } from "react";
import { ContactForm } from "./ContactForm"; // ajusta la ruta a donde tengas ContactForm.tsx

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: ContactModalProps) {
  if (!open) return null;

  // Clic fuera del contenido (sobre el backdrop) cierra el modal.
  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={(el) => {
        // Abre el <dialog> nativo en cuanto se monta (focus trap + Escape).
        if (el && !el.open) el.showModal();
      }}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="contact-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-guinda-200 bg-white p-0 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="block mb-2 text-sm uppercase text-neutral-700">
              Contacto
            </span>
            <h2
              id="contact-modal-title"
              className="text-2xl font-medium sm:text-3xl"
            >
              Registra tu proyecto y pruébalo en vivo
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-2 rounded-md text-neutral-600 hover:bg-guinda-50"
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
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M18 6l-12 12" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        <ContactForm onSubmitted={onClose} />
      </div>
    </dialog>
  );
}
