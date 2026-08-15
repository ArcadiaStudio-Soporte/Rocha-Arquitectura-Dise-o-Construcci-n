import Header from "../../Componentes/Header";

/*
  DIRECTION CONTRACT — Rocha · Estudio de Arquitectura (Persuade)
  THESIS: An architect's landing that reads like a set of construction drawings on
  black — coordinates, hairline rules and gold annotation — not the corporate-blue
  industrial-park template it grew from.
  OWN-WORLD: Near-black ground (#050505), warm surface panels (#11100D), a single
  brushed-gold accent (#C9A84E) used as annotation/lines/coordinates, ivory ink.
  League Spartan throughout, weight- and scale-driven; gold hairlines as the drawing grid.
  STORY: A visitor sees a real studio that designs, builds and sells land in the
  Pachuca corridor, sees the work, and books a conversation with the owner.
  FIRST VIEWPORT: Full-bleed dark project photo, oversized "ROCHA" wordmark with a
  gold coordinate/plot line, one-line positioning, primary CTA bottom-left.
  FORM: Architectural drawing sheet — annotated, gridded, precise.
*/

const services = [
  ["01", "Arquitectura", "Proyecto ejecutivo y diseño conceptual, del croquis inicial a los planos que se construyen."],
  ["02", "Diseño", "Interiorismo, imagen y experiencia del espacio, pensados para su uso real."],
  ["03", "Construcción", "Ejecución y control de calidad en obra, con presupuesto claro."],
  ["04", "Inmobiliaria", "Predios y terrenos con escritura pública en el corredor Pachuca–México, listos para desarrollar."],
];

function Home() {
  return (
    <div className="bg-bg text-ink min-h-screen overflow-x-hidden">
      <Header />

      {/* ---------- HERO ---------- */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden md:p-[4rem]">
        <img
          src="/img/Hero_Img_Rocha.jpg"
          alt="Proyecto arquitectónico de Rocha"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Degradado inferior: negro sólido → transparente para legibilidad */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black via-black/65 to-transparent" />

        {/* Coordenadas / anotación */}
        <div className="hidden md:flex absolute top-28 right-10 flex-col items-end gap-1 text-white/80 text-xs tracking-[0.25em] rise" style={{ animationDelay: "0.5s" }}>
          <span>20°07′ N · 98°44′ O</span>
          <span className="text-white/80">PACHUCA · HIDALGO</span>
        </div>

        <div className="relative w-full px-6 md:px-10 pb-14 md:pb-20">
          <p className="rise flex items-center gap-4 text-white text-xs md:text-sm tracking-[0.3em] uppercase mb-6" style={{ animationDelay: "0.1s" }}>
            <span className="h-px w-10 bg-white" />
            Arquitectura · Diseño · Construcción
          </p>
          <h1 className="rise" style={{ animationDelay: "0.2s" }}>
            <span className="sr-only">Rocha · Arquitectura, Diseño y Construcción</span>
            <img
              src="/LogoRocha.png"
              alt="Rocha Arquitectura"
              className="w-[75vw] md:w-[55vw] lg:w-[40rem] max-w-full h-auto object-contain object-left"
            />
          </h1>
          <div className="rise mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8" style={{ animationDelay: "0.35s" }}>
            <p className="max-w-xl text-lg md:text-xl text-white leading-snug">
              Estudio de arquitectura, construcción e inmobiliaria en
              <span className="text-white font-medium"> Pachuca Hidalgo</span>. Diseñamos, construimos y vendemos suelo listo para desarrollar.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#contacto" className="bg-white text-black text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-white/90 transition-colors">
                Hablemos de tu proyecto
              </a>
              <a href="/predio-5-hectareas-tolcayuca-hidalgo" className="bg-surface text-ink text-sm tracking-[0.2em] uppercase px-8 py-4 hover:opacity-90 transition-opacity">
                Ver predios
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MANIFIESTO ---------- */}
      <section className="w-full px-6 md:px-[4rem] py-[4rem] md:py-[8rem]">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <p className="md:col-span-3 text-primary text-xs tracking-[0.3em] uppercase pt-2">
            El estudio
          </p>
          <div className="md:col-span-9">
            <p className="text-3xl md:text-5xl lg:text-6xl leading-[1.05] font-medium">
              Construimos donde crece el país. Cada obra nace de la topografía,
              la luz y el uso real del espacio —
              <span className="text-muted"> nunca de una plantilla.</span>
            </p>
            <p className="mt-8 max-w-2xl text-muted text-lg leading-relaxed">
              Somos un equipo de arquitectos y constructores asentado en Pachuca,
              Hidalgo. Integramos diseño, ejecución de obra y venta de suelo bajo un
              mismo techo, para que tu proyecto avance sin intermediarios.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- SERVICIOS ---------- */}
      <section id="servicios" className="w-full px-6 md:px-[4rem] lg:px-[8rem] py-20 md:py-28 pt-0 bg-white">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <h2 className="text-4xl md:text-6xl font-semibold leading-none">Lo que hacemos</h2>
          <p className="text-muted max-w-sm">Cuatro disciplinas, un solo interlocutor de principio a fin.</p>
        </div>
        <div className="flex flex-col">
          {services.map(([num, title, desc]) => (
            <div key={num} className="group grid md:grid-cols-12 gap-4 md:gap-8 items-baseline px-[2rem] py-8 md:py-10 rounded-sm transition-colors hover:bg-surface">
              <span className="md:col-span-1 text-primary text-sm tracking-widest">{num}</span>
              <h3 className="md:col-span-4 text-2xl md:text-4xl font-medium group-hover:text-primary transition-colors">{title}</h3>
              <p className="md:col-span-6 text-muted leading-relaxed">{desc}</p>
              <span className="hidden md:block md:col-span-1 text-right text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">→</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- EL TERRENO (vista aérea real) ---------- */}
      <section id="terreno" className="relative w-full min-h-[70vh] flex items-end overflow-hidden p-[0] md:p-[4rem]">
        <img src="/img/IMG_Rocha_4.png" alt="Vista aérea del corredor México–Pachuca junto al predio en Tolcayuca" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black via-black/85 to-transparent" />
        <div className="relative w-full px-6 md:px-10 py-14 md:py-20">
          <p className="text-white text-xs tracking-[0.3em] uppercase mb-5">El terreno</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-[0.9] max-w-3xl text-white">
            Suelo plano sobre el corredor Pachuca–México
          </h2>
          <p className="mt-6 max-w-xl text-white text-lg leading-relaxed">
            Nuestro predio de cinco hectáreas en Tolcayuca, a 300 m de la autopista,
            listo para desarrollar.
          </p>
          <a href="/predio-5-hectareas-tolcayuca-hidalgo" className="inline-block mt-8 bg-white text-black text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-white/90 transition-colors">
            Conocer el predio
          </a>
        </div>
      </section>

      {/* ---------- PREDIO DESTACADO ---------- */}
      <section className="w-full px-6 md:px-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto min-h-[320px] rounded-sm bg-surface">
            <img src="/img/CTA_Img_Rocha.jpg" alt="Predio de 5 hectáreas en Tolcayuca" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center bg-surface rounded-sm p-8 md:p-14">
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Oportunidad · Inmobiliaria</span>
            <p className="mt-5 text-3xl md:text-5xl font-semibold leading-[0.95]">
              Cinco hectáreas listas para construir
            </p>
            <p className="mt-6 text-muted leading-relaxed max-w-lg">
              50,000 m² de suelo plano con escritura pública, a 300 m de la autopista
              México–Pachuca y dentro de la Zona Metropolitana de Pachuca. Rodeado de
              parques industriales y desarrollos de primer nivel.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[["300 m", "A la 85D"], ["20–25 min", "Al AIFA"], ["40–45 min", "A CDMX"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-xl md:text-2xl text-primary">{n}</p>
                  <p className="text-xs md:text-sm text-muted">{l}</p>
                </div>
              ))}
            </div>
            <a href="/predio-5-hectareas-tolcayuca-hidalgo" className="mt-9 self-start bg-primary text-bg text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-primary-light transition-colors">
              Ver el predio
            </a>
          </div>
        </div>
      </section>

      {/* ---------- CONTACTO ---------- */}
      <section id="contacto" className="w-full px-6 md:px-[4rem] lg:p-[8rem] py-24 md:py-36 bg-[#FFFCF5]">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-6">Contacto</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-[0.9]">
              Hablemos hoy.<br />
              <span className="text-muted">Te responde el propietario.</span>
            </h2>
            <p className="mt-8 max-w-lg text-muted text-lg leading-relaxed">
              Cuéntanos qué quieres construir o qué buscas en el corredor Pachuca–México.
              Sin intermediarios, con presupuesto claro.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="tel:+527710000000" className="bg-primary text-bg text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-primary-light transition-colors">
                Llamar ahora
              </a>
              <a href="mailto:contacto@rocha.mx" className="bg-surface text-ink text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-primary hover:text-bg transition-colors">
                Enviar correo
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-10 flex flex-col justify-center gap-8">
            {[
              ["Estudio", "Pachuca, Hidalgo · México"],
              ["Correo", "contacto@rocha.mx"],
              ["Teléfono", "+52 771 000 0000"],
              ["Horario", "Lun–Sáb · 9:00–18:00"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between">
                <span className="text-muted text-sm tracking-[0.2em] uppercase">{k}</span>
                <span className="text-ink text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="w-full px-6 md:px-10 py-10 border-t border-line bg-[#FFFCF5]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-muted text-sm">
          <span className="tracking-[0.25em] text-ink font-semibold">ROCHA · ARQUITECTURA</span>
          <span>© {new Date().getFullYear()} Rocha. Pachuca, Hidalgo.</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;
