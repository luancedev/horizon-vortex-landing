export function Hero() {
  return (
    <header className="flex flex-col items-center justify-center p-10 mt-10">
      <div className="flex items-center gap-3 px-5 py-1 text-white bg-emerald-900 rounded-2xl animate-fade-in-down mb-15">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="w-5 animate-pulse icon icon-tabler icons-tabler-outline icon-tabler-rosette-discount-check"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M5 7.2a2.2 2.2 0 0 1 2.2 -2.2h1a2.2 2.2 0 0 0 1.55 -.64l.7 -.7a2.2 2.2 0 0 1 3.12 0l.7 .7c.412 .41 .97 .64 1.55 .64h1a2.2 2.2 0 0 1 2.2 2.2v1c0 .58 .23 1.138 .64 1.55l.7 .7a2.2 2.2 0 0 1 0 3.12l-.7 .7a2.2 2.2 0 0 0 -.64 1.55v1a2.2 2.2 0 0 1 -2.2 2.2h-1a2.2 2.2 0 0 0 -1.55 .64l-.7 .7a2.2 2.2 0 0 1 -3.12 0l-.7 -.7a2.2 2.2 0 0 0 -1.55 -.64h-1a2.2 2.2 0 0 1 -2.2 -2.2v-1a2.2 2.2 0 0 0 -.64 -1.55l-.7 -.7a2.2 2.2 0 0 1 0 -3.12l.7 -.7a2.2 2.2 0 0 0 .64 -1.55v-1" />
          <path d="M9 12l2 2l4 -4" />
        </svg>
        <span className="text-sm">Servicios Digitales</span>
      </div>

      <h2 className="text-5xl font-bold text-center w-3xl">
        Servicios web diseñados para captar clientes directo en tu CRM o Excel
      </h2>
      <p className="mt-5 text-xl text-center w-5xl text-slate-600">
        En Horizon Vertex desarrollamos tu sitio corporativo, landing comercial
        o tienda en línea con captura automática de prospectos y facturación
        fiscal lista desde el primer día.
      </p>

      <button className="flex items-center justify-center gap-2 px-2 py-4 text-white transition-colors cursor-pointer bg-guinda w-96 rounded-2xl outline-transparent outline-1 mt-15 hover:bg-white hover:text-guinda hover:outline-guinda ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-down"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M12 5l0 14" />
          <path d="M18 13l-6 6" />
          <path d="M6 13l6 6" />
        </svg>
        <span>Ir al formulario de vinculación</span>
      </button>

      <div className="w-full max-w-4xl mt-5 overflow-hidden bg-white border rounded-md border-guinda-200">
        <img
          src="public/Hero.jpg"
          alt="Composición arquitectónica de interfaces web conectadas a CRM y hojas de cálculo de Horizon Vertex"
          className="object-cover w-full h-64 md:h-80"
          data-stitch-original-src="05dd9ec4f0484e48===../../images/hero_web_studio.jpg"
        />
      </div>
    </header>
  );
}
