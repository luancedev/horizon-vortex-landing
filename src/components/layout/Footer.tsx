export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200 bg-light-surface">
      <div className="flex flex-col items-center justify-between gap-4 px-6 py-4 mx-auto min-h-20 max-w-7xl md:flex-row md:py-0">
        <div className="flex flex-wrap items-center justify-center gap-2 text-center md:justify-start md:text-left">
          <span
            className="font-headline text-title-md text-light-on-surface"
            data-design-text-token="title-md"
          >
            Horizon Vertex
          </span>

          <span
            className="font-body text-body-sm text-light-on-surface-variant"
            data-design-text-token="body-sm"
          >
            · Servicios Web · Alta SAT vigente
          </span>
        </div>

        <nav
          aria-label="Navegación del pie de página"
          className="flex items-center gap-6 font-body text-body-sm text-light-on-surface-variant"
        >
          <a
            href="#servicios"
            className="transition-colors duration-state-change hover:text-light-primary"
          >
            Servicios
          </a>
          <a
            href="#integracion"
            className="transition-colors duration-state-change hover:text-light-primary"
          >
            CRM y Excel
          </a>
          <a
            href="#formulario-crm"
            className="transition-colors duration-state-change hover:text-light-primary"
          >
            Cotizar
          </a>
        </nav>
      </div>
    </footer>
  );
}
