import { useEffect } from 'react';
import catalog from './data/catalog.json';
import muestra from './data/muestra.json';
import story from './data/story.json';
import { initMundoAtomico } from './lib/mundoAtomicoEngine';

export default function App() {
  useEffect(() => {
    initMundoAtomico({ catalog, story, muestra });
  }, []);

  return (
    <>
      <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="defs">
        <symbol id="infoTomo" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="7.3" r="1.25" fill="currentColor" />
          <path d="M12 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="micro" viewBox="0 0 24 24">
          <path
            d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-6 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 8c.4-3.6 5.7-3.1 5.2.3-.3 1.6-2.7 1.9-2.7 3.7m0 2.2v.2"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </symbol>
        <symbol id="pagina" viewBox="0 0 24 24">
          <path
            d="M5 2h10l4 4v16H5ZM14 2v5h5M8 11h8m-8 4h8m-8 4h5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="salto" viewBox="0 0 24 24">
          <path d="M5 4v16l13-8Z M18 4h2v16h-2Z" fill="currentColor" />
        </symbol>
        <symbol id="pausa" viewBox="0 0 24 24">
          <path d="M5 4h5v16H5zm9 0h5v16h-5z" fill="currentColor" />
        </symbol>
        <symbol id="reproducir" viewBox="0 0 24 24">
          <path d="M6 3v18l15-9Z" fill="currentColor" />
        </symbol>
        <symbol id="atomo" viewBox="0 0 54 54">
          <g stroke="currentColor" fill="none" strokeWidth="2.4">
            <ellipse cx="27" cy="27" rx="25" ry="9" />
            <ellipse cx="27" cy="27" rx="25" ry="9" transform="rotate(60 27 27)" />
            <ellipse cx="27" cy="27" rx="25" ry="9" transform="rotate(-60 27 27)" />
          </g>
          <circle fill="currentColor" cx="27" cy="27" r="4" />
        </symbol>
        <symbol id="flecha" viewBox="0 0 24 24">
          <path d="M1 12h21m-8-8 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" />
        </symbol>
        <symbol id="marca" viewBox="0 0 24 24">
          <path
            d="M5 3h14v18l-7-5-7 5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="buscar" viewBox="0 0 24 24">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.2" />
        </symbol>
        <symbol id="ampliar" viewBox="0 0 24 24">
          <path
            d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </symbol>
        <symbol id="cerrar" viewBox="0 0 24 24">
          <path d="M5 5l14 14m0-14L5 19" stroke="currentColor" strokeWidth="2" />
        </symbol>
        <symbol id="estrella" viewBox="0 0 40 40">
          <path d="M20 0c2 16 4 18 20 20-16 2-18 4-20 20C18 24 16 22 0 20 16 18 18 16 20 0Z" fill="currentColor" />
        </symbol>
      </svg>

      <a href="#presentacion" className="skip">
        Saltar al ensayo
      </a>

      <header className="mast">
        <div className="wrap cabecera">
          <button
            className="burger"
            id="showMenu"
            aria-label="Menú de secciones"
            aria-controls="menu"
            aria-expanded="false"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 5h20M2 12h20M2 19h20" fill="none" stroke="currentColor" strokeWidth="2.6" />
            </svg>
          </button>
          <a href="#inicio" className="logo" aria-label="Mundo Atómico 2.7, inicio">
            <span>Mundo</span> <span>Atómico</span> <small>2.7</small>
          </a>
          <nav aria-label="Secciones">
            <a href="#relato">Ensayo visual</a>
            <a href="#tapas">Tapas</a>
            <a href="#archivo">Archivo</a>
            <a href="#nota">Nota curatorial</a>
          </nav>
          <div className="tools">
            <button className="preguntasBtn" type="button" data-ask="peron" aria-label="Preguntas al archivo">
              <svg className="ico" aria-hidden="true">
                <use href="#micro" />
              </svg>
              <span>Preguntas</span>
            </button>
            <button className="editOnly curar" aria-label="Mi curaduría" data-open="edit">
              <svg className="ico">
                <use href="#marca" />
              </svg>
              <span>Mi curaduría</span> <span className="qty"></span>
            </button>
            <button className="glass" data-search="" aria-label="Buscar en el archivo">
              <svg className="ico">
                <use href="#buscar" />
              </svg>
            </button>
          </div>
        </div>
        <div id="menu" hidden>
          <div className="wrap menuGrid">
            <nav aria-label="Índice">
              <a href="#cine">Proyección</a>
              <button data-ask="peron">Preguntale al archivo</button>
              <a href="#presentacion">Presentación</a>
              <a href="#relato">Ensayo visual</a>
              <a href="#tapas">Las 23 tapas</a>
              <a href="#archivo">Buscar en el archivo</a>
              <a href="#nota">Nota curatorial</a>
            </nav>
            <div id="allCats"></div>
          </div>
        </div>
      </header>

      <main>
        <audio id="banda" src="/nocturnal-analog.mp3" preload="none" loop></audio>

        <div id="salon">
          <section id="cine" aria-label="Proyección de ciencia ficción" aria-roledescription="Galería" tabIndex={-1}>
            <div id="escenario">
              <div id="planos" aria-hidden="true"></div>
              <div className="firmamento" aria-hidden="true"></div>
              <svg
                className="orbitales"
                viewBox="0 0 1360 560"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="lineaOrbita" x1="0" x2=".88" y1="1" y2="0">
                    <stop stopColor="#79dfff" stopOpacity="0" />
                    <stop offset=".27" stopColor="#8feaff" stopOpacity=".77" />
                    <stop offset=".58" stopColor="#d0f5ff" stopOpacity=".08" />
                    <stop offset=".87" stopColor="#e0faff" stopOpacity=".12" />
                    <stop offset="1" stopColor="#a4eaff" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="centroLuz">
                    <stop stopColor="white" />
                    <stop offset=".13" stopColor="#e7ffff" />
                    <stop offset=".32" stopColor="#57eaff" stopOpacity=".88" />
                    <stop offset=".61" stopColor="#00aafa" stopOpacity=".36" />
                    <stop offset="1" stopColor="#0073ff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g stroke="url(#lineaOrbita)" strokeWidth="1" fill="none">
                  <ellipse cx="956" cy="257" rx="552" ry="318" transform="rotate(-28 956 257)" />
                  <ellipse
                    cx="940"
                    cy="257"
                    rx="552"
                    ry="318"
                    transform="rotate(-28 940 257)"
                    opacity=".57"
                    strokeDasharray="2 8"
                  />
                  <ellipse cx="974" cy="230" rx="595" ry="304" transform="rotate(18 974 230)" opacity=".55" />
                </g>
                <g fill="url(#centroLuz)" transform="translate(522 278)">
                  <ellipse rx="125" ry="1.9" />
                  <ellipse rx="48" ry="4.8" />
                  <circle r="26" opacity=".4" />
                  <circle r="5" />
                </g>
              </svg>
              <div className="proyInfo">
                <div className="tipo">
                  <span aria-hidden="true"></span>Proyección <i>/</i> Ciencia ficción
                </div>
                <h2 id="tituloPase"></h2>
                <div id="paseAuthor"></div>
                <button id="originalPase" type="button">
                  <svg className="ico" aria-hidden="true">
                    <use href="#pagina" />
                  </svg>
                  <span id="fuentePase"></span>
                  <span className="abrirFuente">Ver original</span>
                </button>
                <button id="preguntaPase" type="button">
                  <svg className="ico" aria-hidden="true">
                    <use href="#micro" />
                  </svg>
                  <span></span>
                </button>
              </div>
            </div>
            <div className="mandos">
              <div className="transporte">
                <button id="prevPase" aria-label="Imagen anterior" title="Imagen anterior">
                  <svg className="ico" aria-hidden="true">
                    <use href="#salto" />
                  </svg>
                </button>
                <button id="playPase" aria-label="Pausar proyección"></button>
                <button id="nextPase" aria-label="Imagen siguiente" title="Imagen siguiente">
                  <svg className="ico" aria-hidden="true">
                    <use href="#salto" />
                  </svg>
                </button>
              </div>
              <span id="nPase" aria-hidden="true"></span>
              <div id="pistas" role="group" aria-label="Elegir ilustración"></div>
              <button
                id="musica"
                className="sonido"
                type="button"
                aria-label="Reproducir música"
                aria-pressed="false"
                aria-controls="banda"
                title="Reproducir música · Nocturnal Analog"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 9h4l5-4v14l-5-4H3z" />
                  <path className="silencio" d="m16 10 5 5m0-5-5 5" />
                  <path className="ondas" d="M16 8.5a5.2 5.2 0 0 1 0 7M19 5.5a9.4 9.4 0 0 1 0 13" />
                </svg>
                <span>Música</span>
              </button>
              <button id="abrirSala" type="button" aria-label="Pantalla completa">
                <svg className="ico" aria-hidden="true">
                  <use href="#ampliar" />
                </svg>
                <span>Pantalla completa</span>
              </button>
            </div>
            <p id="avisoAudio" role="status" hidden></p>
          </section>
        </div>

        <section className="wrap hero" aria-label="Portada">
          <article className="lead">
            <figure className="exhibit">
              <div id="covers"></div>
              <svg
                className="lens"
                viewBox="0 0 1200 650"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <radialGradient id="halo">
                    <stop stopColor="#fff" />
                    <stop offset=".05" stopColor="#e9ffff" stopOpacity=".98" />
                    <stop offset=".16" stopColor="#8ff9ff" stopOpacity=".89" />
                    <stop offset=".36" stopColor="#1ecbff" stopOpacity=".57" />
                    <stop offset=".7" stopColor="#0085ff" stopOpacity=".21" />
                    <stop offset="1" stopColor="#004cff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="beam">
                    <stop stopColor="#fff" />
                    <stop offset=".09" stopColor="#dcffff" />
                    <stop offset=".22" stopColor="#7aeaff" stopOpacity=".96" />
                    <stop offset=".5" stopColor="#33c3ff" stopOpacity=".75" />
                    <stop offset=".82" stopColor="#1a82ff" stopOpacity=".23" />
                    <stop offset="1" stopColor="#0075ff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="amber">
                    <stop stopColor="#fff3cb" />
                    <stop offset=".08" stopColor="#ffb341" stopOpacity=".8" />
                    <stop offset=".36" stopColor="#ff5418" stopOpacity=".52" />
                    <stop offset=".7" stopColor="#ff2a12" stopOpacity=".2" />
                    <stop offset="1" stopColor="#ff1500" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="glass">
                    <stop stopColor="#00b4ff" stopOpacity="0" />
                    <stop offset=".76" stopColor="#1bbdfb" stopOpacity=".07" />
                    <stop offset=".92" stopColor="#75edff" stopOpacity=".13" />
                    <stop offset=".953" stopColor="#94c8ff" stopOpacity=".33" />
                    <stop offset=".973" stopColor="#ff8e6f" stopOpacity=".14" />
                    <stop offset="1" stopColor="#ffa081" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="film" x2="1" y2=".38">
                    <stop stopColor="#fffdf1" stopOpacity=".36" />
                    <stop offset=".24" stopColor="#ff7826" stopOpacity=".19" />
                    <stop offset=".85" stopColor="#ff471d" stopOpacity=".044" />
                    <stop offset="1" stopColor="#f26446" stopOpacity=".22" />
                  </linearGradient>
                  <path id="ghost" d="M-36 -15L-15 -36H15L36 -15V15L15 36H-15L-36 15Z" fill="url(#film)" />
                </defs>
                <g className="reflection">
                  <ellipse cx="186" cy="240" rx="376" ry="255" opacity=".49" fill="url(#halo)" />
                  <ellipse cx="186" cy="240" rx="205" ry="195" opacity=".37" fill="url(#glass)" />
                  <ellipse cx="187" cy="240" rx="910" ry="26" opacity=".5" fill="url(#halo)" />
                  <ellipse cx="180" cy="240" rx="914" ry="4" fill="url(#beam)" />
                  <ellipse cx="362" cy="233.5" rx="561" ry="1.6" opacity=".42" fill="url(#beam)" />
                  <ellipse cx="155" cy="249" rx="740" ry="2" opacity=".45" fill="url(#beam)" />
                  <ellipse cx="530" cy="239" rx="596" ry="1" opacity=".69" fill="url(#beam)" />
                  <ellipse cx="1043" cy="240" rx="320" ry="12" opacity=".37" fill="url(#beam)" />
                  <ellipse cx="186" cy="240" rx="97" ry="70" fill="url(#halo)" />
                  <ellipse cx="186" cy="240" rx="95" ry="3" transform="rotate(-39 186 240)" opacity=".68" fill="url(#halo)" />
                  <ellipse cx="186" cy="240" rx="86" ry="3" transform="rotate(45 186 240)" opacity=".54" fill="url(#halo)" />
                  <ellipse cx="186" cy="240" rx="4" ry="82" opacity=".65" fill="url(#halo)" />
                  <ellipse cx="186" cy="240" rx="266" ry="8" fill="url(#beam)" />
                  <ellipse cx="186" cy="240" rx="26" ry="23" fill="url(#beam)" />
                  <ellipse cx="186" cy="240" rx="11" ry="8" fill="#fff" />
                  <g className="ghosts">
                    <circle cx="455" cy="296" r="24" fill="url(#halo)" opacity=".18" />
                    <circle cx="736" cy="353" r="39" fill="url(#glass)" opacity=".44" />
                    <use href="#ghost" transform="translate(826 371) scale(.56)" opacity=".57" />
                    <circle cx="885" cy="384" r="60" fill="url(#amber)" opacity=".21" />
                    <use href="#ghost" transform="translate(953 397) rotate(-8) scale(1.28)" opacity=".71" />
                    <circle cx="1100" cy="428" r="151" fill="url(#glass)" opacity=".36" />
                    <use href="#ghost" transform="translate(1150 438) rotate(-10) scale(4.3)" opacity=".24" />
                  </g>
                </g>
              </svg>
              <figcaption>
                <span id="issueCap" aria-live="polite"></span>
                <span id="switch" aria-label="Cambiar tapa destacada"></span>
              </figcaption>
            </figure>
            <a className="mainText" href="#presentacion">
              <span className="kicker">Ensayo visual</span>
              <h1 id="mainTitle">Mundo Atómico 2.7</h1>
              <p id="bajada"></p>
              <span className="read">
                Leer el ensayo{' '}
                <svg aria-hidden="true" className="ico">
                  <use href="#flecha" />
                </svg>
              </span>
            </a>
          </article>
          <aside className="side" aria-label="Selección editorial">
            <button className="feature" data-view="15-1">
              <span className="frame">
                <img
                  id="corazon"
                  src="/img/15-1.webp"
                  referrerPolicy="no-referrer"
                  alt="Detalle de la tapa con un corazón abierto y cirujanos"
                />
              </span>
              <span className="featureText">
                <span className="kicker">Anatomía de una tapa</span>
                <strong>¿Qué hacen estos cirujanos adentro de un corazón?</strong>
                <span className="metadata">Mundo Atómico &nbsp; / &nbsp; N.º 15 &nbsp; / &nbsp; 1954</span>
              </span>
            </button>
            <button className="teaser" data-view="11-89">
              <span>
                <span className="kicker">Exploración espacial</span>
                <strong>En 1953 imaginaban un viaje a la Luna para 1977</strong>
                <span className="metadata">N.º 11 &nbsp; / &nbsp; Pág. 89</span>
              </span>
              <span className="frame">
                <img id="luna" src="/img/11-89.webp" referrerPolicy="no-referrer" alt="Naves junto a la Luna" />
              </span>
            </button>
            <button className="teaser" data-view="4-51">
              <span>
                <span className="kicker">Clima</span>
                <strong>La promesa de hacer llover a pedido</strong>
                <span className="metadata">N.º 4 &nbsp; / &nbsp; Pág. 51</span>
              </span>
              <span className="frame">
                <img
                  id="lluvia"
                  src="/img/4-1.webp"
                  referrerPolicy="no-referrer"
                  alt="La lluvia artificial en la tapa del número 4"
                />
              </span>
            </button>
          </aside>
        </section>

        <article className="wrap section" id="presentacion" aria-labelledby="tituloEnsayo">
          <div className="rule" aria-hidden="true"></div>
          <div className="editorial">
            <header>
              <h2 id="tituloEnsayo">El Futuro era Atómico</h2>
              <h3>
                Inteligencia artificial, memoria científica y nuevas perspectivas para la divulgación del patrimonio
                tecnológico argentino
              </h3>
            </header>
            <div>
              <p>
                <strong>Presentación de Mundo Atómico 2.7</strong>
              </p>
              <p>
                Entre 1950 y 1955, la revista argentina <em>Mundo Atómico</em> expresó una concepción del futuro
                estrechamente vinculada al desarrollo científico, la industrialización, la independencia económica y la
                soberanía tecnológica. La energía nuclear, la exploración espacial, la cibernética y la automatización
                constituían algunos de los principales campos sobre los que se proyectaban las expectativas de
                transformación de la sociedad.
              </p>
              <p>
                Más de siete décadas después, la inteligencia artificial permite recuperar, organizar e interpretar
                aquel patrimonio documental desde nuevas perspectivas metodológicas y comunicacionales.
              </p>
              <p>
                <em>El Futuro era Atómico</em> propone una aproximación a las representaciones de la ciencia y la
                tecnología en la Argentina de mediados del siglo XX, mediante una experiencia de divulgación digital
                que articula investigación histórica, análisis visual, curaduría documental e inteligencia artificial.
              </p>
              <p>
                El proyecto <em>Mundo Atómico 2.7</em> reúne los veintitrés números de la publicación y sistematiza 504
                referencias documentales, facilitando la exploración de sus contenidos mediante búsquedas temáticas,
                asociaciones conceptuales y recorridos visuales.
              </p>
              <p>
                La incorporación de inteligencia artificial permitió ampliar las posibilidades de organización del
                archivo, establecer relaciones entre documentos y desarrollar nuevas modalidades de acceso al
                conocimiento científico. Su utilización se complementa con criterios de selección, contextualización y
                verificación documental que preservan la integridad de las fuentes originales.
              </p>
              <p>
                La propuesta adquiere una dimensión histórica particularmente significativa al emplear tecnologías
                contemporáneas vinculadas con aquellos campos del conocimiento que la propia revista comenzaba a
                divulgar durante la década de 1950.
              </p>
              <p>
                Desde esta perspectiva, el proyecto invita a reflexionar sobre las continuidades y transformaciones de
                los imaginarios tecnológicos, las políticas científicas nacionales y las formas de circulación social
                del conocimiento.
              </p>
              <p>
                <strong>El Futuro era Atómico</strong> constituye, en definitiva, una experiencia de recuperación de la
                memoria científica argentina y una exploración de las posibilidades que ofrece la inteligencia
                artificial para la democratización del conocimiento, la preservación del patrimonio cultural y la
                divulgación pública de la ciencia.
              </p>
            </div>
          </div>
        </article>

        <section className="wrap section" id="relato">
          <div className="rule">
            <span className="eyebrow">
              <svg className="ico">
                <use href="#estrella" />
              </svg>
              Ensayo visual
            </span>
            <span id="credit"></span>
          </div>
          <div className="editorial">
            <h2 id="pregunta"></h2>
            <p id="entrada"></p>
          </div>
          <div id="navNotas" role="group" aria-label="Recorrer las notas" hidden>
            <span id="rangoNotas" role="status" aria-atomic="true"></span>
            <span className="pistaNotas" aria-hidden="true">
              <span></span>
            </span>
            <button type="button" id="notaAnterior" aria-label="Nota anterior" aria-controls="essay" disabled>
              <svg className="ico" aria-hidden="true">
                <use href="#salto" />
              </svg>
            </button>
            <button type="button" id="notaSiguiente" aria-label="Nota siguiente" aria-controls="essay">
              <svg className="ico" aria-hidden="true">
                <use href="#salto" />
              </svg>
            </button>
          </div>
          <div id="essay" role="region" aria-labelledby="pregunta" aria-roledescription="carrusel" tabIndex={0}></div>
          <button className="editOnly btn border" data-open="edit">
            Editar el recorrido
          </button>
        </section>

        <section id="tapas" className="dark section">
          <div className="wrap">
            <div className="rule">
              <span className="eyebrow">
                <svg className="ico">
                  <use href="#estrella" />
                </svg>
                Colección de tapas
              </span>
              <span>1950 – 1955</span>
            </div>
            <div className="editorial">
              <h2>Veintitrés miradas</h2>
              <p>
                Pasá el cursor por cada tapa para ver su ficha editorial. Tocá el número para consultar todas las
                firmas y el sumario original, o la imagen para ampliarla.
              </p>
            </div>
            <div id="gallery"></div>
          </div>
        </section>

        <section className="wrap section" id="archivo">
          <div className="rule">
            <span className="eyebrow">
              <svg className="ico">
                <use href="#estrella" />
              </svg>
              Archivo de la revista
            </span>
            <span>23 fascículos</span>
          </div>
          <div className="editorial">
            <h2>Buscá en la revista</h2>
            <p>
              Explorá 504 referencias por tema, título, firma o palabra clave. Las etiquetas son lecturas actuales de
              los sumarios y de páginas seleccionadas. La búsqueda no cubre el texto completo de los PDF.
            </p>
          </div>
          <div className="consultaSuelta">
            <button className="preguntasBtn" type="button" data-ask="peron">
              <svg className="ico" aria-hidden="true">
                <use href="#micro" />
              </svg>
              Preguntale al archivo
            </button>
            <button className="link" data-ask="peron">
              ¿Cómo era la política científica del gobierno de Perón?
            </button>
          </div>
          <div className="filters">
            <label className="search">
              Palabra clave
              <div>
                <svg className="ico">
                  <use href="#buscar" />
                </svg>
                <input
                  id="q"
                  type="search"
                  placeholder="Probá con Huemul, Evita o cibernética"
                  autoComplete="off"
                  maxLength={120}
                  aria-controls="results"
                />
              </div>
            </label>
            <label>
              Año o número
              <select id="issue">
                <option value="">Todos los números</option>
              </select>
            </label>
            <label>
              Tema
              <select id="theme">
                <option value="">Todos los temas</option>
              </select>
            </label>
          </div>
          <div className="keywords">
            <div id="hints" aria-label="Palabras sugeridas"></div>
            <button data-index="" className="link">
              Todas las palabras A–Z
            </button>
          </div>
          <div id="dictionary" hidden>
            <div className="bar">
              <h3 id="dictTitle">Índice de palabras clave</h3>
              <button className="close" id="closeDict" aria-label="Cerrar índice">
                <svg className="ico">
                  <use href="#cerrar" />
                </svg>
              </button>
            </div>
            <div id="letters" role="group" aria-label="Inicial de la palabra"></div>
            <div id="entries"></div>
          </div>
          <div className="bar" id="listtop">
            <span role="status" id="count"></span>
            <button id="clear" className="link">
              Limpiar filtros
            </button>
          </div>
          <div id="results"></div>
          <div id="pag" className="bar">
            <button id="back" className="btn border">
              Anterior
            </button>
            <span id="pg"></span>
            <button id="next" className="btn border">
              Siguiente
            </button>
          </div>
        </section>

        <section className="wrap section" id="nota">
          <div className="rule">
            <span className="eyebrow">
              <svg className="ico">
                <use href="#estrella" />
              </svg>
              Nota curatorial
            </span>
            <span id="firma"></span>
          </div>
          <div className="editorial">
            <h2>Cómo se hizo</h2>
            <div>
              <p id="statement"></p>
              <p className="small">
                La proyección combina viñetas de ficción, ilustraciones científicas y tapas. Los encuadres, los títulos
                de las escenas y las preguntas son parte de esta curaduría. Al abrir cada fuente se ve la página
                completa. Las imágenes provienen de ejemplares digitalizados de <em>Mundo Atómico</em>. Cada ficha
                identifica su fuente. Las firmas corresponden a los artículos y no necesariamente a sus ilustraciones.
                Los PDF se abren en Drive según los permisos de cada archivo.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <a className="logo" href="#inicio" aria-label="Mundo Atómico 2.7, inicio">
          <span>Mundo</span> <span>Atómico</span> <small>2.7</small>
        </a>
        <div className="redes" role="group" aria-label="Redes sociales">
          <svg
            role="img"
            aria-label="Instagram"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="2" width="20" height="20" rx="5.7" />
            <circle cx="12" cy="12" r="4.7" />
            <circle cx="18.1" cy="5.9" r="1.3" fill="currentColor" stroke="none" />
          </svg>
          <svg role="img" aria-label="YouTube" width="30" height="22" viewBox="0 0 30 22" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M15 .5C12 .5 5 .6 3.2 1.1A3.9 3.9 0 0 0 .6 3.8C0 6 0 9.3 0 11s0 5 .6 7.2a3.9 3.9 0 0 0 2.6 2.7c1.8.5 8.8.6 11.8.6s10-.1 11.8-.6a3.9 3.9 0 0 0 2.6-2.7C30 16 30 12.7 30 11s0-5-.6-7.2a3.9 3.9 0 0 0-2.6-2.7C25 .6 18 .5 15 .5ZM12 6.5v9l8-4.5Z"
            />
          </svg>
        </div>
        <a href="#inicio">Volver al inicio</a>
      </footer>

      <div id="anticipo" className="datosNumero" aria-hidden="true" hidden></div>

      <dialog id="ficha" className="datosNumero" aria-labelledby="tituloFicha">
        <div className="bar modalhead">
          <h2 id="tituloFicha"></h2>
          <button className="close" data-close="" aria-label="Cerrar ficha editorial" autoFocus>
            <svg className="ico" aria-hidden="true">
              <use href="#cerrar" />
            </svg>
          </button>
        </div>
        <div id="cuerpoFicha" tabIndex={0} role="region" aria-label="Datos editoriales y firmas"></div>
      </dialog>

      <dialog id="sala" aria-label="Proyección a pantalla completa"></dialog>

      <dialog id="consultas" aria-labelledby="consultaTitulo">
        <div className="bar modalhead">
          <h2 id="consultaTitulo">Preguntale al archivo</h2>
          <button className="close" data-close="" aria-label="Cerrar preguntas">
            <svg className="ico" aria-hidden="true">
              <use href="#cerrar" />
            </svg>
          </button>
        </div>
        <form id="preguntar" role="search" aria-label="Preguntas a la revista">
          <div>
            <input
              id="consulta"
              type="search"
              maxLength={240}
              placeholder="Escribí tu pregunta o un tema"
              autoComplete="off"
              aria-label="Tu pregunta"
              required
            />
            <button type="submit" className="btn solid">
              Consultar
            </button>
          </div>
          <p>18 respuestas con fuentes. Para otros temas, buscamos notas en los 23 fascículos.</p>
        </form>
        <div id="lectura">
          <div id="respuesta" tabIndex={-1} aria-live="polite"></div>
          <aside id="preguntas">
            <h3>Más preguntas</h3>
            <div id="recomendadas"></div>
            <details id="todasPreguntas">
              <summary>Ver todas las preguntas</summary>
              <div id="restantes"></div>
            </details>
          </aside>
        </div>
      </dialog>

      <dialog id="viewer" aria-label="Visor de páginas">
        <div className="bar modalhead">
          <strong id="viewlabel"></strong>
          <button className="close" aria-label="Cerrar visor" data-close="">
            <svg className="ico">
              <use href="#cerrar" />
            </svg>
          </button>
        </div>
        <div id="art">
          <button aria-label="Alternar ampliación" id="zoom">
            <img id="photo" alt="" />
          </button>
        </div>
        <div className="bar modalfoot" id="vfoot"></div>
      </dialog>

      <dialog className="editOnly" id="editor" aria-label="Editor del ensayo">
        <div className="bar modalhead">
          <h2>Mi curaduría</h2>
          <button className="close" aria-label="Cerrar editor" data-close="">
            <svg className="ico">
              <use href="#cerrar" />
            </svg>
          </button>
        </div>
        <div className="work">
          <p>
            Este borrador es tu punto de partida. Elegí una pregunta, ordená las piezas y escribí un epígrafe para
            cada una. Tus cambios se guardan en este navegador.
          </p>
          <div className="tabs">
            <button data-tab="t1">Textos</button>
            <button data-tab="t2">
              Piezas <span className="qty"></span>
            </button>
            <button data-tab="t3">Bitácora</button>
            <button data-tab="t4">Descargas</button>
          </div>
          <section id="t1" className="panel">
            <label>
              Título de la web
              <input data-field="title" maxLength={75} />
            </label>
            <label>
              Presentación
              <textarea data-field="deck" rows={2} maxLength={360}></textarea>
            </label>
            <label>
              Pregunta del ensayo
              <input data-field="question" maxLength={160} />
            </label>
            <label>
              Introducción
              <textarea data-field="intro" rows={4}></textarea>
            </label>
            <label>
              Firma de la curaduría
              <input data-field="author" placeholder="Tu nombre o el del equipo" maxLength={110} />
            </label>
            <label>
              Nota curatorial
              <textarea data-field="statement" rows={6}></textarea>
            </label>
          </section>
          <section id="t2" className="panel" hidden>
            <p>
              Las notas se recorren de izquierda a derecha. Cambiá el orden para ensayar otros diálogos. Podés sumar
              tapas o resultados desde el archivo con el ícono de marcador.
            </p>
            <div className="bar">
              <button className="link" id="addArt">
                Elegir páginas del interior
              </button>
              <button className="link" data-go="archivo">
                Ir al archivo
              </button>
            </div>
            <div id="interiores" hidden></div>
            <div id="items"></div>
          </section>
          <section id="t3" className="panel" hidden>
            <p>Anotá tus decisiones en primera persona. Estos apuntes quedan fuera de la web que exportás.</p>
            <label>
              Bitácora del proceso
              <textarea
                rows={12}
                data-field="journal"
                placeholder="¿Qué quería mostrar? ¿Qué vinculó la IA? ¿Qué elegí, corregí o descarté al mirar los originales? ¿Qué cambió cuando reordené las imágenes?"
              ></textarea>
            </label>
            <p className="small" id="chars" aria-live="polite"></p>
            <p>
              Ejemplo para investigar y contar con tus palabras. En el n.º 7, el sumario llama a una nota «Los
              trabajos en la isla Huemul». En la página 16 se lee «Trabájase con éxito creciente en Huemul». ¿Qué
              cambia al recuperar ese título y cómo lo mostrarías?
            </p>
            <button className="btn border" id="txt">
              Descargar bitácora (.txt)
            </button>
          </section>
          <section id="t4" className="panel" hidden>
            <h3>Versión para leer</h3>
            <p>
              Descargá un único archivo <b>index.html</b> con tu selección, la proyección, la música, las preguntas, la
              galería y el buscador. Podés abrirlo en tu computadora sin conexión. Los PDF requieren internet. No se
              incluyen el editor ni la bitácora.
            </p>
            <button className="btn red" id="export">
              Descargar web
            </button>
            <p id="exportMessage" role="status"></p>
            <p>
              Para compartirla por Internet, podés subir ese archivo a la raíz de un repositorio de GitHub y activar
              Pages para la rama principal desde Settings. Antes, revisá las condiciones de reproducción y los permisos
              de los enlaces de Drive.
            </p>
            <h3>Copia para seguir editando</h3>
            <p>
              Guardá una copia de tus textos, selección y bitácora. Para continuar en otro navegador, importá el archivo
              en este editor.
            </p>
            <div className="actions">
              <button className="btn border" id="backup">
                Guardar proyecto
              </button>
              <button className="btn border" id="restore">
                Importar proyecto
              </button>
            </div>
            <input type="file" id="file" accept=".json" hidden />
            <p id="importMessage" role="status"></p>
          </section>
        </div>
        <div className="bar modalfoot">
          <span id="saveStatus" role="status"></span>
          <button className="btn solid" data-go="relato">
            Ver el ensayo
          </button>
        </div>
      </dialog>

      <div className="editOnly" id="toast" role="status"></div>
    </>
  );
}
