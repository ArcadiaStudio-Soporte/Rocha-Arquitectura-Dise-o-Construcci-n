import Header from "../../Componentes/Header";

/* ---------- Datos reales del proyecto (ficha de inversión) ---------- */

// Banda de 4 datos de la portada (Pág. 01)
const datos = [
  ["300 m", "A la autopista México–Pachuca"],
  ["20–25 min", "Al aeropuerto AIFA"],
  ["40–45 min", "A la Ciudad de México"],
  ["Tren", "Suburbano"],
];

// Sección 01 · Ubicación y conectividad (Pág. 02–05)
const corredores = [
  ["85D", "Autopista México–Pachuca"],
  ["AIFA", "Aeropuerto · 20–25 min"],
  ["40D", "Corredor carretero"],
  ["57", "Corredor carretero"],
  ["TREN", "Tren Felipe Ángeles"],
  ["CEM", "Corredor carretero"],
];

// Sección 02 · El entorno y vecinos (Pág. 06–08)
const vecinos = [
  ["Parque Industrial PLATAH", "35 empresas · +9 mil MDP de inversión", "/img/PLATAH.webp"],
  ["Mercado Libre", "Fase 2 de PLATAH", "/img/MERCADOLIBRE.jpg"],
  ["Farmacias Guadalajara", "+6 ha · de los más grandes de Latinoamérica", "/img/FARMACIA.jpg"],
  ["Central de Abastos Miguel Hidalgo", "+26 ha · 500 bodegas · conecta 6 estados", "/img/CENTRAL.jpg"],
  ["Universidad Politécnica Metropolitana", "", "/img/UPM.webp"],
  ["Muebles Dixy", "", "/img/DIXY.webp"],
];

// Sección 04 · Suelo, topografía y relieve (Pág. 16–22)
const imgTopografia = [
  "/img/IMG_Rocha_1.jpg",
  "/img/IMG_Rocha_2.jpg",
  "/img/IMG_Rocha_3.jpg",
  "/img/IMG_Rocha_4.jpg",
];
const chipsTopografia = [
  "Relieve plano",
  "Topografía plana / semiplana",
  "Uso de suelo mixto e industrial",
  "Buena capacidad de carga",
];
const tablaTopografia = [
  ["Altitud", "2,419 m s.n.m."],
  ["Clima", "Templado subhúmedo · 12–16 °C"],
  ["Uso de suelo", "Mixto e industrial"],
  ["Capacidad de carga", "Buena"],
];

// Sección 04 · Infraestructura y servicios (Pág. 23–24)
const infraestructura = [
  "Subestación eléctrica",
  "Red de baja, media y alta tensión",
  "Agua potable CAASIM",
  "Fibra óptica",
  "Amplias vialidades",
  "Alumbrado",
  "Energía solar",
  "Clase A",
];

/* ---------- Componentes locales ---------- */

function Banda({ n, title }) {
  return (
    <div className="w-full bg-primary text-bg px-6 md:px-[4rem] py-3 flex items-center gap-4 text-xs sm:text-sm md:text-base tracking-widest uppercase font-medium">
      <span className="shrink-0">Sección {n}</span>
      <span className="h-px flex-1 bg-bg" />
      <span className="text-right">{title}</span>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="bg-surface text-ink px-5 py-2 text-sm md:text-base rounded-full">
      {children}
    </span>
  );
}

function PrediosTZ() {
  return (
    <>
      <Header />
      <div className="w-full bg-bg text-ink overflow-x-hidden">
        {/* ===================== PORTADA / FICHA (Pág. 01) ===================== */}
        <section className="pt-[4rem] px-[1.8rem] md:px-0">
          <span className="bg-[#55451F] text-[#F5F5F3] text-xs px-[1rem] py-[.5rem] ml-[2rem]">
            En venta
          </span>
          <p className="flex flex-col leading-none text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8vw] mt-6">
            <span>Cinco Hectáreas</span>
            <span className="self-end text-primary">Listas Para Construir</span>
          </p>
          <div className="flex flex-col md:flex-row justify-end gap-6 md:gap-8 mt-8">
            <p className="w-full md:w-[50%] text-base sm:text-lg lg:text-xl text-muted">
              Ubicado en Tolcayuca, Hidalgo, dentro de la Zona PLATAH (ZMP / ZMVM),
              a apenas 300 m de la autopista México – Pachuca y con acceso inmediato
              a la carretera Tolcayuca – Zapotlán.
            </p>
            <div className="flex items-center gap-4">
              <a href="#seccion-01" className="bg-surface text-ink text-sm tracking-widest uppercase px-6 py-3 hover:bg-primary hover:text-bg transition-colors">Saber Más</a>
              <a href="#contacto" className="bg-primary text-bg text-sm tracking-widest uppercase px-6 py-3 hover:bg-primary-light transition-colors">Contactanos</a>
            </div>
          </div>
        </section>

        <img src="/img/Hero_Img_Rocha.jpg" alt="Predio de 5 hectáreas en Tolcayuca, Hidalgo" className="w-full aspect-16/9 object-cover mt-[4rem]" />

        {/* Ficha de inversión */}
        <section className="px-6 md:px-[8rem] py-10 md:py-[4rem] grid md:grid-cols-3 gap-8 md:gap-10">
          {[
            ["Superficie", "5 hectáreas · 50,000 m²"],
            ["Ubicación", "Tolcayuca, Hidalgo"],
            ["Zona", "PLATAH · ZMP / ZMVM"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-primary text-xs tracking-[0.25em] uppercase">{k}</p>
              <p className="text-xl md:text-2xl lg:text-3xl mt-2">{v}</p>
            </div>
          ))}
        </section>

        {/* Banda de 4 datos */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 px-6 md:px-[4rem] py-[4rem] md:py-[8rem] lg:py-[12rem] gap-10 lg:gap-[4rem] bg-white">
          {datos.map(([n, l]) => (
            <div key={l}>
              <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary">{n}</p>
              <p className="text-sm sm:text-base text-muted mt-1">{l}</p>
            </div>
          ))}
        </div>

        {/* ===================== SECCIÓN 01 · UBICACIÓN Y CONECTIVIDAD ===================== */}
        <section id="seccion-01">
          <div className="px-6 md:px-[4rem] py-[4rem] md:py-[8rem] lg:py-[12rem]">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none max-w-2xl">
                Una de las rutas logísticas más importantes del centro del país
              </h2>
              <p className="w-full md:w-[38%] text-base sm:text-lg md:text-lg lg:text-xl text-muted">
                Dentro de la conurbación metropolitana de Pachuca y a un costado de la
                Zona PLATAH, con conexión directa a los principales corredores.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
              {corredores.map(([code, label]) => (
                <div key={code} className="bg-surface rounded-sm p-5 md:p-6 flex flex-col justify-between aspect-square">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary">{code}</p>
                  <p className="text-xs md:text-sm text-muted leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== SECCIÓN 02 · EL ENTORNO Y VECINOS ===================== */}
        <section>
          <div className="px-6 md:px-[4rem] py-[4rem] md:py-[8rem] lg:py-[12rem] bg-[#FFFCF5]">
            <div className="flex flex-col md:flex-row p-0 justify-between gap-6 md:gap-12 mb-10 md:mb-12">
              <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none">
                <span>Ya Tienes a los Vecinos</span> <br />
                <span className="text-primary">Correctos</span>
              </p>
              <p className="w-full md:w-[40%] text-base sm:text-lg md:text-lg lg:text-xl text-muted">
                Empresas y proyectos de primer nivel que ya eligieron esta zona y respaldan la plusvalía de tu terreno.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {vecinos.map(([title, desc, img], i) => (
                <div className="group" key={title}>
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="flex justify-between items-start mt-4 text-sm sm:text-base md:text-base">
                    <p className="leading-tight group-hover:text-primary transition-colors pr-3">{title}</p>
                    <button className="bg-primary text-bg rounded-full px-4 py-1 text-xs shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </button>
                  </div>
                  {desc && <p className="text-muted text-sm mt-1 leading-tight">{desc}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ===================== SECCIÓN 04 · SUELO, TOPOGRAFÍA E INFRAESTRUCTURA ===================== */}
        <section>
          <div className="px-6 md:px-[4rem] py-[4rem] md:py-[8rem] lg:py-[12rem]">
            <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none">Suelo, Topografía y Relieve</p>

            {/* Imágenes IMG_Rocha 1–4 (antes divs negros) */}
            <div className="w-full my-[2rem] grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[2rem]">
              {imgTopografia.map((img, i) => (
                <div key={i} className="aspect-9/14 overflow-hidden rounded-sm bg-surface group">
                  <img src={img} alt={`Vista del terreno ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
              ))}
            </div>

            {/* Chips de topografía */}
            <div className="flex flex-wrap gap-4">
              {chipsTopografia.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>

            {/* Tabla de datos + descripción */}
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-12">
              <dl className="border-t border-line">
                {tablaTopografia.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 py-4 border-b border-line">
                    <dt className="text-muted text-sm md:text-base tracking-wide uppercase">{k}</dt>
                    <dd className="text-lg md:text-xl lg:text-2xl text-ink text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-base sm:text-lg md:text-lg lg:text-xl text-muted self-center">
                El relieve es predominantemente plano, lo que facilita el desarrollo
                de parques industriales y zonas urbanas de usos mixtos a los costados
                de la vía.
              </p>
            </div>

            {/* Infraestructura y servicios */}
            <div className="mt-14">
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6">Infraestructura y servicios</h3>
              <div className="flex flex-wrap gap-4">
                {infraestructura.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== CIERRE (Pág. 25) ===================== */}
        <section id="contacto" className="px-6 md:px-[4rem] py-10 md:py-[4rem] bg-black">
          <div className="rounded-xl relative w-full aspect-auto md:aspect-16/8 py-[7rem] md:py-0 rounded-sm flex flex-col justify-center items-center gap-14 md:gap-20 overflow-hidden">
            {/* Fondo: imagen del predio + overlay para legibilidad */}
            <img src="/img/IMG_Rocha_2.jpg" alt="Predio de Rocha en Tolcayuca, Hidalgo" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/55" />

            
            <div className="relative w-[92%] md:w-[80%] bg-bg rounded-sm shadow-xl p-10 md:p-[4.5rem] flex flex-col justify-center items-center text-center">
              <p className="relative text-2xl sm:text-3xl md:text-3xl lg:text-4xl leading-tight text-center">
                <span>Piénsalo… tu proyecto</span>
                <span>empieza aquí </span>
                <span>¿Te animas?</span>
              </p>
              <p className="text-base sm:text-lg md:text-lg mt-6 text-muted">Te responde el propietario, sin intermediarios.</p>
              <a href="mailto:contacto@rocha.mx" className="bg-primary text-bg text-sm tracking-widest uppercase px-8 py-4 mt-10 hover:bg-primary-light transition-colors">Enviar mensaje</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default PrediosTZ;
