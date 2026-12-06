import { useState } from "react";
import type { MouseEvent } from "react";
import { ContactForm } from "./ContactForm";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: ContactModalProps) {
  if (!open) return null;
  return <ContactDialog onClose={onClose} />;
}

function ContactDialog({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);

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
      <div className="p-6 sm:p-8 text-center">
        <div className="flex items-center justify-end gap-4 mb-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-2 rounded-md text-neutral-600 hover:bg-guinda-50 cursor-pointer"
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

        <h2
          id="contact-modal-title"
          className="text-2xl font-medium sm:text-3xl"
        >
          ¡Recibimos tu proyecto!
        </h2>

        <div className="py-6 text-center">
          <p className="text-neutral-600">
            Nuestro equipo te responderá en menos de 24 horas hábiles.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 mt-6 text-white rounded-lg bg-guinda hover:bg-white hover:text-guinda cursor-pointer outline outline-transparent hover:outline-guinda"
          >
            Cerrar
          </button>
        </div>
      </div>
    </dialog>
  );
}
