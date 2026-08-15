import { useCallback, useEffect, useRef, useState } from "react";
import Header from "../../Componentes/Header";

/* ---------- Datos reales del proyecto (ficha de inversión) ---------- */

// Banda de 4 datos de la portada (Pág. 01)
const datos = [
  ["300 m", "A la autopista México–Pachuca"],
  ["20–25 min", "Al aeropuerto AIFA"],
  ["40–45 min", "A la Ciudad de México"],
  ["Tren", "Tren Felipe Ángeles (CDMX–Pachuca)"],
];

// Sección 01 · Ubicación y conectividad (Pág. 02–05)
const corredores = [
  ["85D", "México – Pachuca", "Autopista a 300 m del predio"],
  ["57", "México – Querétaro", "Corredor industrial hacia el Bajío"],
  ["40D", "Arco Norte", "Libramiento que enlaza el centro del país"],
  ["150D", "México – Puebla", "Salida al sureste y al Puerto de Veracruz"],
  ["CEM", "Circuito Exterior Mexiquense", "Conexión con la ZMVM sin cruzar la ciudad"],
  ["AIFA", "Aeropuerto Felipe Ángeles", "20–25 min"],
  ["AICM", "Aeropuerto Internacional de la CDMX", "40–45 min"],
  ["CEDA", "Central de Abastos Miguel Hidalgo", "+26 ha · 500 bodegas · conecta 6 estados"],
  ["TREN", "Tren Felipe Ángeles", "CDMX – AIFA – Pachuca"],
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
  "/img/IMG_Rocha_1.png",
  "/img/IMG_Rocha_2.png",
  "/img/IMG_Rocha_3.png",
  "/img/IMG_Rocha_4.png",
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

// Visor para abrir cada imagen del terreno en grande
function Lightbox({ imagenes, indice, onClose, onCambiar }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onCambiar(1);
      if (e.key === "ArrowLeft") onCambiar(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowPrevio;
    };
  }, [onClose, onCambiar]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista del terreno ${indice + 1} de ${imagenes.length}`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10"
    >
      <button
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute top-4 right-4 md:top-6 md:right-6 text-white/80 hover:text-white text-3xl leading-none px-3 py-1"
      >
        ×
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onCambiar(-1); }}
        aria-label="Imagen anterior"
        className="absolute left-2 md:left-6 text-white/80 hover:text-white text-4xl leading-none px-3 py-2"
      >
        ‹
      </button>

      <img
        src={imagenes[indice]}
        alt={`Vista del terreno ${indice + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full max-w-full object-contain rounded-sm"
      />

      <button
        onClick={(e) => { e.stopPropagation(); onCambiar(1); }}
        aria-label="Imagen siguiente"
        className="absolute right-2 md:right-6 text-white/80 hover:text-white text-4xl leading-none px-3 py-2"
      >
        ›
      </button>

      <p className="absolute bottom-5 text-white/70 text-sm tracking-widest">
        {indice + 1} / {imagenes.length}
      </p>
    </div>
  );
}

// Video del predio en grande, continuando desde donde iba la miniatura
function VideoModal({ desdeSegundo, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowPrevio;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video del predio"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10"
    >
      <button
        onClick={onClose}
        aria-label="Cerrar video"
        className="absolute top-4 right-4 md:top-6 md:right-6 text-white/80 hover:text-white text-3xl leading-none px-3 py-1"
      >
        ×
      </button>
      <video
        ref={videoRef}
        src="/img/video.mp4"
        controls
        autoPlay
        playsInline
        onLoadedMetadata={() => {
          if (videoRef.current) videoRef.current.currentTime = desdeSegundo;
        }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-full max-w-5xl rounded-sm bg-black"
      />
    </div>
  );
}

function PrediosTZ() {
  const [imgAbierta, setImgAbierta] = useState(null);
  const [videoAbierto, setVideoAbierto] = useState(false);
  const miniVideoRef = useRef(null);

  const abrirVideo = () => {
    miniVideoRef.current?.pause();
    setVideoAbierto(true);
  };

  const cambiarImg = useCallback(
    (paso) =>
      setImgAbierta((i) =>
        i === null ? i : (i + paso + imgTopografia.length) % imgTopografia.length
      ),
    []
  );
  const cerrarImg = useCallback(() => setImgAbierta(null), []);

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
              Ubicado en Tolcayuca, Hidalgo, dentro de la Zona PLATAH (Zona
              Metropolitana de Pachuca / Zona Metropolitana del Valle de México),
              a apenas 300 m de la autopista México – Pachuca y con acceso inmediato
              a la carretera Tolcayuca – Zapotlán.
            </p>
            <div className="flex items-center gap-4">
              <a href="#seccion-01" className="bg-surface text-ink text-sm tracking-widest uppercase px-6 py-3 hover:bg-primary hover:text-bg transition-colors">Saber Más</a>
              <a href="#contacto" className="bg-primary text-bg text-sm tracking-widest uppercase px-6 py-3 hover:bg-primary-light transition-colors">Contactanos</a>
            </div>
          </div>
        </section>

        {/* Imagen principal con el video del predio en miniatura */}
        <div className="relative w-full mt-[4rem]">
          <img src="/img/Hero_Img_Rocha.jpg" alt="Predio de 5 hectáreas en Tolcayuca, Hidalgo" className="w-full aspect-16/9 object-cover" />

          <div className="absolute right-3 top-3 bottom-3 md:top-auto md:right-8 md:bottom-8 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 flex flex-col w-40 sm:w-56 md:w-72 lg:w-[26rem] xl:w-[32rem] bg-black/80 backdrop-blur-sm rounded-sm shadow-xl ring-1 ring-white/20 overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="text-white/80 text-[10px] md:text-xs tracking-[0.2em] uppercase">
                Video del predio
              </span>
              <button
                type="button"
                onClick={abrirVideo}
                aria-label="Ver el video en grande"
                title="Ver en grande"
                className="text-white/70 hover:text-white text-xs md:text-sm leading-none px-2 py-1"
              >
                ⤢
              </button>
            </div>
            <video
              ref={miniVideoRef}
              src="/img/video.mp4"
              controls
              muted
              playsInline
              preload="metadata"
              className="w-full flex-1 min-h-0 md:flex-none md:aspect-video object-cover bg-black"
            />
          </div>
        </div>

        {/* Ficha de inversión */}
        <section className="px-6 md:px-[8rem] py-10 md:py-[4rem] grid md:grid-cols-3 gap-8 md:gap-10">
          {[
            ["Superficie", "5 hectáreas · 50,000 m²"],
            ["Ubicación", "Tolcayuca, Hidalgo"],
            ["Zona", "PLATAH · Zona Metropolitana de Pachuca / Zona Metropolitana del Valle de México"],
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {corredores.map(([code, title, detalle]) => (
                <div key={code} className="bg-surface rounded-sm p-5 md:p-6 flex flex-col justify-between gap-6 min-h-[10rem] md:min-h-[12rem]">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary">{code}</p>
                  <div>
                    <p className="text-base md:text-lg leading-tight">{title}</p>
                    <p className="text-xs md:text-sm text-muted leading-tight mt-1">{detalle}</p>
                  </div>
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
                <button
                  key={i}
                  type="button"
                  onClick={() => setImgAbierta(i)}
                  aria-label={`Abrir vista del terreno ${i + 1}`}
                  className="aspect-9/14 overflow-hidden rounded-sm bg-surface group cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <img src={img} alt={`Vista del terreno ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </button>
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
            <img src="/img/IMG_Rocha_2.png" alt="Predio de Rocha en Tolcayuca, Hidalgo" className="absolute inset-0 w-full h-full object-cover" />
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

      {videoAbierto && (
        <VideoModal
          desdeSegundo={miniVideoRef.current?.currentTime ?? 0}
          onClose={() => setVideoAbierto(false)}
        />
      )}

      {imgAbierta !== null && (
        <Lightbox
          imagenes={imgTopografia}
          indice={imgAbierta}
          onClose={cerrarImg}
          onCambiar={cambiarImg}
        />
      )}
    </>
  );
}

export default PrediosTZ;
