import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // En Home el header es crema (color de fondo); en el resto es negro.
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Inicio", "/"],
    ["Predios", "/predio-5-hectareas-tolcayuca-hidalgo"],
    ["Contacto", "#contacto"],
  ];

  // Fondo del header según página y scroll:
  // - Home: crema (color de fondo).
  // - Resto: negro 100% arriba, negro 75% al hacer scroll.
  const headerBg = isHome
    ? "bg-bg border-b border-line"
    : `border-b border-white/10 transition-colors duration-300 ${
        scrolled ? "bg-black/75 backdrop-blur-md" : "bg-black"
      }`;

  // En Home el logo va sobre un bloque negro, así que usa la versión clara.
  const logoSrc = "/LogoRocha.png";
  const logoBox = isHome
    ? "bg-black self-stretch px-5 md:px-7"
    : "";
  const navLink = isHome
    ? "text-muted hover:text-ink"
    : "text-white/70 hover:text-white";
  const ctaBtn = isHome
    ? "bg-ink text-bg hover:opacity-90"
    : "bg-white text-black hover:bg-white/90";
  const barColor = isHome ? "bg-ink" : "bg-white";
  const mobilePanel = isHome
    ? "bg-bg border-t border-line"
    : "bg-black/95 backdrop-blur-md border-t border-white/10";
  const mobileLink = isHome
    ? "text-muted hover:text-ink border-b border-line"
    : "text-white/70 hover:text-white border-b border-white/10";

  return (
    <header className={`sticky top-0 z-50 w-full ${headerBg}`}>
      <div className="w-full px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className={`flex items-center leading-none ${logoBox}`}>
          <img
            src={logoSrc}
            alt="Rocha Arquitectura"
            className="h-9 md:h-11 w-auto object-contain object-left shrink-0"
          />
        </a>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={`text-xs tracking-[0.2em] uppercase transition-colors ${navLink}`}
            >
              {label}
            </a>
          ))}
          <a
            href="#contacto"
            className={`text-xs tracking-[0.2em] uppercase px-6 py-2.5 transition-colors ${ctaBtn}`}
          >
            Cotizar
          </a>
        </nav>

        {/* Botón hamburguesa */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          aria-expanded={open}
          className="md:hidden flex flex-col justify-center gap-[6px] w-8 h-8"
        >
          <span
            className={`block h-[2px] w-7 ${barColor} transition-transform duration-300 ${
              open ? "translate-y-[8px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-7 ${barColor} transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-7 ${barColor} transition-transform duration-300 ${
              open ? "-translate-y-[8px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Menú móvil */}
      <nav
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${mobilePanel} ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-1">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className={`py-3 text-sm tracking-[0.2em] uppercase last:border-0 ${mobileLink}`}
            >
              {label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className={`mt-3 text-center text-sm tracking-[0.2em] uppercase px-6 py-3 transition-colors ${ctaBtn}`}
          >
            Cotizar
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
