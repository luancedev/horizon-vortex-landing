export function NavBar() {
  return (
    <nav className="sticky top-0 flex items-center justify-between h-16 p-5 text-black border-b bg-neutral-100 border-slate-200">
      <a className="flex gap-2 text-2xl" href="">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#780026"></rect>
          <path
            d="M8 22L16 9L24 22H19.5L16 15.8L12.5 22H8Z"
            fill="#FFFFFF"
          ></path>
          <circle cx="16" cy="22" r="2.2" fill="#FEB63C"></circle>
        </svg>
        <span className="text-2xl font-medium">Horizon Vertex</span>
      </a>

      <ul className="flex gap-10">
        <li>
          <a
            href="#about"
            className="transition-all hover:text-guinda hover:font-bold"
          >
            Sobre Nosotros
          </a>
        </li>

        <li>
          <a
            href="#services"
            className="transition-all hover:text-guinda hover:font-bold"
          >
            Servicios
          </a>
        </li>
      </ul>

      <div className="py-2 text-white bg-guinda px-7 rounded-xl hover:bg-guinda/90">
        <a href="#contact">Contactanos</a>
      </div>
    </nav>
  );
}
