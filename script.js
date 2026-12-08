const DAYS = [
  {
    id: "lunes",
    day: "Lunes 23 de noviembre",
    shortDay: "Lun 23",
    subtitle: "Sesión virtual · Conferencias en línea",
    photos: [
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez - 240904 (1).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez - 240904 (2).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez - 240904 (3).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez-240904(4).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez-240904(5).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez - 240904 (6).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez - 240904 (7).png",
      "fotos_evidencia/sesion-virtual-lunes/Alfonso Garcia Hernandez - 240904 (8).png"
    ],
    events: [
      {
        type: "Conferencia magistral",
        title: "De las Palabras a la Inteligencia Artificial: PLN en Español",
        speaker: "Dr. Víctor Giovanni Morales Trujillo",
        place: "Conferencia virtual",
        reflection: "Esta conferencia me despertó mucha curiosidad por el PLN. Me gustó entender que detrás de una IA que responde en español hay muchísimo trabajo de análisis del lenguaje, y me quedé con ganas de aprender más sobre cómo las máquinas interpretan lo que escribimos; sentí como si me hubieran dado el primer mapa para entender este mundo.",
        conclusion: "El procesamiento de lenguaje natural permite que las máquinas analicen texto y voz en español, pero sus resultados dependen del contexto y de la calidad de los datos.",
        interest: "La diferencia entre entender palabras, interpretar significado y generar una respuesta útil.",
        challenge: "Probar una herramienta de PLN con textos reales y analizar sus aciertos y errores."
      },
      {
        type: "Conferencia magistral",
        title: "Innovación digital con Inteligencia Artificial responsable e inclusiva",
        speaker: "Dra. Yenny Villuendas-Rey",
        place: "Conferencia virtual",
        reflection: "Esta charla me hizo pensar que la tecnología también tiene ética. No basta con crear algo innovador; también importa que sea justo, transparente y que no deje fuera a nadie. Me dejó claro que innovar con IA también implica responsabilidad social y ética, algo que se me queda muy grabado.",
        conclusion: "Una solución basada en IA puede considerarse innovadora solo si también es transparente, responsable y accesible para distintos grupos.",
        interest: "Cómo detectar sesgos y diseñar productos tecnológicos que incluyan a más personas.",
        challenge: "Incluir criterios de privacidad, equidad y transparencia al iniciar un proyecto con IA."
      },
      {
        type: "Conferencia magistral",
        title: "No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás",
        speaker: "Mtra. Erika Vilches González",
        place: "Conferencia virtual",
        reflection: "Me dio un buen empujón de ánimo. En vez de sentir miedo por la IA, salí con la idea de adaptarme, experimentar y aprender a usar estas herramientas como aliadas para seguir creciendo en mi área.",
        conclusion: "Los modelos de lenguaje y los agentes pueden apoyar el trabajo, siempre que se integren con aprendizaje práctico y revisión humana.",
        interest: "La diferencia entre pedir una respuesta a un LLM y construir un agente que complete tareas.",
        challenge: "Aprender continuamente una herramienta de IA y documentar qué resultados son confiables."
      },
      {
        type: "Conferencia magistral",
        title: "Hackeando Mentes: La ingeniería social y su impacto en México",
        speaker: "MGTI. Ricardo Luis Ignacio Sánchez",
        place: "Conferencia virtual",
        reflection: "Esta conferencia me puso bastante alerta. Me di cuenta de que muchos ataques no empiezan en un sistema, sino en la confianza de las personas, y me dejó la lección de ser más cuidadoso con la información que comparto y cómo la protejo.",
        conclusion: "La ingeniería social aprovecha emociones y confianza, por lo que la prevención también depende de la educación y los procesos.",
        interest: "Las técnicas comunes de manipulación y cómo reconocer mensajes sospechosos.",
        challenge: "Aplicar una pausa de revisión antes de compartir datos o aceptar solicitudes digitales."
      },
      {
        type: "Conferencia magistral",
        title: "Ask Me Anything: Pregunta lo que quieras a un Ex-Googler y emprendedor en IA Responsable",
        speaker: "Dr. Héctor Manuel Pérez Urbina",
        place: "Conferencia virtual",
        reflection: "Escuchar la experiencia de alguien que ha estado en la industria me motivó mucho. Me llevé la idea de que el camino profesional se construye con curiosidad, preparación y decisiones responsables, no solo con conocimiento técnico.",
        conclusion: "La experiencia profesional combina conocimiento técnico, actitud responsable y aprendizaje constante.",
        interest: "Las decisiones que toman los especialistas al emprender con tecnologías emergentes.",
        challenge: "Buscar mentores y proyectos donde pueda convertir la curiosidad en experiencia."
      },
      {
        type: "Conferencia magistral",
        title: "IA en entornos de desarrollo reales",
        speaker: "I.S.C. Irving Jahir Ramírez Flores",
        place: "Conferencia virtual",
        reflection: "Aquí conecté lo que aprendemos en clase con lo que pasa en proyectos reales. Me gustó ver que la IA puede integrarse al desarrollo, pero también que hay que probar, validar y entender bien el problema antes de usarla.",
        conclusion: "Integrar IA en software real requiere definir el problema, probar resultados y mantener control sobre los errores.",
        interest: "El flujo de trabajo para incorporar IA en aplicaciones profesionales.",
        challenge: "Crear una prueba pequeña con IA y validar su funcionamiento antes de usarla."
      },
      {
        type: "Conferencia magistral",
        title: "Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration",
        speaker: "Mtro. Alexander Agudelo Cardenas",
        place: "Conferencia virtual",
        reflection: "Esta fue de las que más me volaron la cabeza. La idea de combinar lenguaje natural, aprendizaje y robótica me hizo imaginar hasta dónde puede llegar la tecnología cuando distintas áreas trabajan juntas; sentí que estaba viendo el futuro frente a mí.",
        conclusion: "Los sistemas robóticos pueden combinar visión, lenguaje y demostraciones humanas para interpretar mejor su entorno.",
        interest: "Cómo un robot transforma instrucciones naturales en acciones seguras.",
        challenge: "Investigar una aplicación práctica de la robótica en entornos cotidianos o industriales."
      },
      {
        type: "Conferencia magistral",
        title: "Análisis de datos para la toma de decisiones estratégicas",
        speaker: "Dra. Lesly Katherin Herrera Riveros",
        place: "Conferencia virtual",
        reflection: "Me quedó claro que los datos no son solo números: son pistas. Aprendí que saber analizarlos puede marcar la diferencia entre tomar una decisión a ciegas o tomar una decisión inteligente.",
        conclusion: "El análisis de datos aporta evidencia para decidir, pero los datos deben interpretarse dentro de su contexto.",
        interest: "La relación entre indicadores, patrones y decisiones estratégicas.",
        challenge: "Usar una hoja de datos sencilla para responder una pregunta concreta con evidencia."
      }
    ]
  },
  {
    id: "martes",
    day: "Martes 24 de noviembre",
    shortDay: "Mar 24",
    subtitle: "Jornada presencial · Cancha techada UTXJ",
    photos: [
      "fotos_evidencia/martes/271d9513-cf3b-49e7-b675-12354f78b766.jpg",
      "fotos_evidencia/martes/db293c52-f584-41fb-ad4d-bf5afb6a2dcd.jpg",
      "fotos_evidencia/martes/e6aaef07-92b9-4ef9-a9b9-a8b67db426b2.jpg"
    ],
    events: [
      {
        type: "Conferencia magistral",
        title: "Conferencia magistral",
        speaker: "Francisco Xavier Callejas Ramírez",
        place: "Cancha techada de la UTXJ",
        reflection: "Aunque en el boleto no venía el título completo, la experiencia me dejó algo importante: siempre hay valor en escuchar a personas con trayectorias distintas. Me recordó que el crecimiento también viene de abrir la mente y tomar lo útil de cada mensaje.",
        conclusion: "Las trayectorias profesionales tienen ideas útiles aunque no compartan el mismo punto de partida.",
        interest: "Escuchar experiencias distintas y relacionarlas con las metas personales.",
        challenge: "Identificar una idea de la ponencia que pueda aplicar en mis próximos proyectos."
      }
    ]
  },
  {
    id: "miercoles",
    day: "Miércoles 25 de noviembre",
    shortDay: "Mié 25",
    subtitle: "Centro Cultural Xicotepec · IA, seguridad y salud",
    photos: [
      "fotos_evidencia/miercoles/IMG_20261125_095810_701.webp",
      "fotos_evidencia/miercoles/IMG_20261125_100301_636.webp",
      "fotos_evidencia/miercoles/IMG_20261125_101250_801.webp",
      "fotos_evidencia/miercoles/IMG_20261125_101301_735.webp",
      "fotos_evidencia/miercoles/IMG_20261125_124716_746.webp",
      "fotos_evidencia/miercoles/IMG_20261125_125814_941.webp",
      "fotos_evidencia/miercoles/IMG_20261125_133645_094.webp",
      "fotos_evidencia/miercoles/IMG_20261125_143257_598.webp"
    ],
    events: [
      {
        type: "Conferencia magistral",
        title: "Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales",
        speaker: "Dr. Juan Carlos González Islas",
        place: "Centro Cultural Xicotepec",
        reflection: "Me sorprendió ver cómo la IA puede aplicarse en áreas de salud y movimiento humano. Fue una prueba de que la tecnología no solo sirve para apps o negocios, también puede ayudar a entender mejor a las personas.",
        conclusion: "Combinar IA y ambientes virtuales permite estudiar patrones de movimiento y apoyar decisiones clínicas.",
        interest: "Cómo los datos de movimiento se convierten en indicadores útiles.",
        challenge: "Explorar una aplicación tecnológica que mejore la rehabilitación o la salud."
      },
      {
        type: "Conferencia magistral",
        title: "Estado Actual de la Inteligencia Artificial",
        speaker: "Dr. Félix Agustín Castro Espinoza",
        place: "Centro Cultural Xicotepec",
        reflection: "Esta conferencia me ayudó a ubicarme en el mapa actual de la IA. Entendí que estamos en un momento de cambio rápido y que, como estudiante de TI, me conviene mantenerme aprendiendo constantemente.",
        conclusion: "La IA avanza con rapidez, por lo que mantenerse actualizado es una responsabilidad continua.",
        interest: "Las aplicaciones actuales y las tendencias que están ganando terreno.",
        challenge: "Seguir una tendencia de IA durante un mes y registrar qué aprendí."
      },
      {
        type: "Conferencia magistral",
        title: "Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial",
        speaker: "Ing. Sergio Cruz Molina",
        place: "Centro Cultural Xicotepec",
        reflection: "Me dejó una lección clara: mientras más avanza la tecnología, más importante es protegerla. La seguridad informática no es un extra, es parte del corazón de cualquier sistema bien hecho.",
        conclusion: "Los sistemas con IA necesitan protección en datos, modelos y procesos desde su diseño.",
        interest: "Los nuevos riesgos que aparecen al incorporar IA en aplicaciones conectadas.",
        challenge: "Revisar las amenazas básicas de uno de mis proyectos antes de publicarlo."
      },
      {
        type: "Conferencia magistral",
        title: "Machine Learning: aplicaciones en la salud",
        speaker: "Dra. Abril Valeria Uriarte Arcia",
        place: "Centro Cultural Xicotepec",
        reflection: "Me gustó mucho ver el lado humano del machine learning. Pensar que un modelo puede apoyar diagnósticos o decisiones médicas me hizo sentir que estudiar esto puede tener un impacto real en la vida de las personas.",
        conclusion: "El aprendizaje automático puede apoyar procesos de salud, pero sus resultados deben ser revisados por profesionales.",
        interest: "Cómo un modelo aprende a reconocer patrones clínicos.",
        challenge: "Comprender mejor qué datos necesita un modelo antes de evaluar su precisión."
      },
      {
        type: "Conferencia magistral",
        title: "La transición hacia el diagnóstico médico aumentado por IA",
        speaker: "Dr. Antonio Alarcón Paredes",
        place: "Centro Cultural Xicotepec",
        reflection: "Esta charla me hizo ver la IA como una herramienta que potencia, no que reemplaza. La idea de un diagnóstico aumentado me pareció un gran ejemplo de cómo humanos y tecnología pueden trabajar en equipo.",
        conclusion: "Un diagnóstico aumentado utiliza IA como apoyo, sin quitar la responsabilidad ni el criterio del personal médico.",
        interest: "La colaboración entre especialistas y sistemas inteligentes.",
        challenge: "Diseñar una solución tecnológica pensando primero en quién la revisará y utilizará."
      },
      {
        type: "Conferencia magistral",
        title: "Descifrando el sueño: El impacto de la Inteligencia Artificial en la Apnea Obstructiva",
        speaker: "Dr. Elías Jesús Ventura Molina",
        place: "Centro Cultural Xicotepec",
        reflection: "Nunca había pensado en cómo la IA podía ayudar en temas como el sueño y la apnea. Me llevé la sorpresa de descubrir que hay muchísimos problemas reales donde la tecnología puede hacer la diferencia.",
        conclusion: "La IA puede analizar señales relacionadas con la apnea y ayudar a detectar patrones difíciles de observar.",
        interest: "El uso de datos clínicos y algoritmos para apoyar el estudio del sueño.",
        challenge: "Buscar un problema cotidiano donde la tecnología pueda aportar un apoyo medible."
      }
    ]
  },
  {
    id: "jueves",
    day: "Jueves 26 de noviembre",
    shortDay: "Jue 26",
    subtitle: "Taller práctico · Laboratorio de TI",
    photos: [
      "fotos_evidencia/jueves/344447fc-aee9-4446-8884-2d75d0871731.jpg",
      "fotos_evidencia/jueves/eeb5b81b-11ef-4266-8a25-a85e48c17f07.jpg"
    ],
    events: [
      {
        type: "Taller",
        title: "Conociendo BigQuery y SQL en la nube",
        speaker: "Ing. Angel Ivan Pérez Morales",
        place: "Laboratorio de cómputo 3 - TI",
        reflection: "Este fue mi día más práctico y me gustó mucho. Trabajar con datos en la nube y reforzar SQL me dejó claro que saber consultar y entender información es clave para cualquier proyecto de TI; sentí que desbloqueé una habilidad muy útil para mi inventario como desarrollador.",
        conclusion: "BigQuery permite consultar grandes volúmenes de datos con SQL y facilita llevar el análisis a la nube.",
        interest: "La práctica con consultas, resultados y organización de datos en la nube.",
        challenge: "Crear un proyecto pequeño donde una consulta SQL responda una pregunta de negocio."
      }
    ]
  },
  {
    id: "viernes",
    day: "Viernes 27 de noviembre",
    shortDay: "Vie 27",
    subtitle: "Cierre del congreso · Conferencias finales",
    photos: [
      "fotos_evidencia/viernes/IMG_20261127_105517_421.webp",
      "fotos_evidencia/viernes/IMG_20261127_123105_601.webp",
      "fotos_evidencia/viernes/IMG_20261127_134926_975.webp",
      "fotos_evidencia/viernes/IMG_20261127_144024_691.webp",
      "fotos_evidencia/viernes/IMG_20261127_150937_496.webp",
      "fotos_evidencia/viernes/IMG_20261127_153353_354.webp"
    ],
    events: [
      {
        type: "Conferencia magistral",
        title: "¿IA-tú sabes?",
        speaker: "L.S.C.A. Raúl Eduardo Gonzalez Argote",
        place: "Cancha techada de la UTXJ",
        reflection: "El título me atrapó desde el inicio. Me hizo reflexionar sobre cuánto creemos saber de la IA y cuánto nos falta por aprender. Salí con ganas de cuestionarme más y no quedarme solo con lo superficial.",
        conclusion: "Conocer IA implica comprender sus alcances, sus límites y las consecuencias de confiar demasiado en ella.",
        interest: "Las diferencias entre usar una herramienta de IA y entender cómo produce resultados.",
        challenge: "Verificar una respuesta generada por IA antes de aceptarla como correcta."
      },
      {
        type: "Conferencia magistral",
        title: "Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA",
        speaker: "Ing. Fernando Alberto Aguilar Cano",
        place: "Cancha techada de la UTXJ",
        reflection: "Esta plática me cayó muy directo como estudiante. Me hizo ver que la IA puede ser un copiloto en el aprendizaje, pero yo sigo siendo quien debe entender, decidir y construir. La herramienta ayuda, pero no reemplaza mi criterio.",
        conclusion: "La IA puede apoyar el estudio y la programación, pero el estudiante conserva la responsabilidad de comprender y decidir.",
        interest: "Cómo usar copilotos para aprender sin dejar de practicar el razonamiento propio.",
        challenge: "Resolver una parte con ayuda de IA y explicar después con mis propias palabras qué hice."
      },
      {
        type: "Conferencia magistral",
        title: "¿De qué escuela vienes?",
        speaker: "I.T.I.C. Rodolfo J. Cuevas Cabrera",
        place: "Cancha techada de la UTXJ",
        reflection: "Me gustó porque me hizo pensar en la identidad y el camino que cada quien trae. Más allá de la escuela de origen, lo importante es lo que hacemos con las oportunidades y cómo seguimos creciendo.",
        conclusion: "El crecimiento profesional no depende solo del origen académico, sino de cómo se aprovechan las oportunidades.",
        interest: "La importancia de la identidad, la constancia y el entorno al construir una carrera.",
        challenge: "Definir una meta profesional concreta y trabajar en ella de forma constante."
      },
      {
        type: "Conferencia magistral",
        title: "Del Código al Dato: Construyendo la Tecnología del Futuro",
        speaker: "Ing. Uriel Arturo Leal Romero",
        place: "Cancha techada de la UTXJ",
        reflection: "Sentí que esta charla conectó varias piezas de mi carrera: programar, manejar datos y construir soluciones. Me motivó a no ver las materias por separado, sino como partes de un mismo camino para crear tecnología útil; fue de las que más me hizo pensar en mi futuro profesional.",
        conclusion: "Las aplicaciones modernas combinan código, datos y visión del usuario para crear soluciones completas.",
        interest: "Cómo una idea pasa de una base de datos y un algoritmo a un producto útil.",
        challenge: "Integrar una consulta de datos en una aplicación que ya haya creado."
      },
      {
        type: "Conferencia magistral",
        title: "Más Allá del Producto: Personas, Procesos e Innovación",
        speaker: "I.T.I.C. Edith Calva Pacheco",
        place: "Cancha techada de la UTXJ",
        reflection: "Me recordó que un buen producto no nace solo del código. También hacen falta personas, procesos, comunicación y visión. Fue como entender que la verdadera innovación necesita más que solo técnica.",
        conclusion: "Innovar requiere equipos, procesos claros y una comprensión real de las necesidades de las personas.",
        interest: "La relación entre el trabajo técnico y la gestión de una solución.",
        challenge: "Mejorar la comunicación y documentación al desarrollar mi próximo proyecto."
      },
      {
        type: "Conferencia magistral",
        title: "Ecosistemas Digitales",
        speaker: "M.B.A. Perla Salcedo Sánchez",
        place: "Cancha techada de la UTXJ",
        reflection: "Cerré con una visión más amplia. Entendí que la tecnología vive dentro de ecosistemas donde conviven empresas, usuarios, procesos e ideas. Me llevo el reto de pensar en grande y entender el contexto de lo que construyo.",
        conclusion: "Las soluciones digitales forman parte de ecosistemas donde interactúan usuarios, empresas, datos y procesos.",
        interest: "Cómo se conectan distintas plataformas y actores para crear valor.",
        challenge: "Analizar el contexto completo de un proyecto antes de elegir una solución técnica."
      }
    ]
  }
];

const state = { day: "all", type: "all" };
const daySections = document.getElementById("daySections");
const dayFilters = document.getElementById("dayFilters");
const typeFilter = document.getElementById("typeFilter");
const statCount = document.getElementById("statCount");
const statDays = document.getElementById("statDays");
const statTalks = document.getElementById("statTalks");
const statWorkshops = document.getElementById("statWorkshops");
const statPhotos = document.getElementById("statPhotos");

function totalEvents() { return DAYS.reduce((n, d) => n + d.events.length, 0); }
function totalPhotos() { return DAYS.reduce((n, d) => n + d.photos.length, 0); }

function renderStats() {
  statCount.textContent = totalEvents();
  statDays.textContent = DAYS.length;
  statTalks.textContent = DAYS.flatMap(d => d.events).filter(e => e.type === "Conferencia magistral").length;
  statWorkshops.textContent = DAYS.flatMap(d => d.events).filter(e => e.type === "Taller").length;
  statPhotos.textContent = totalPhotos();
}

function renderFilters() {
  const buttons = [{ label: "Todos", value: "all" }, ...DAYS.map(d => ({ label: d.shortDay, value: d.id }))];
  dayFilters.innerHTML = buttons.map(b => `
    <button class="filter-btn ${state.day === b.value ? "active" : ""}" data-day="${b.value}" type="button">${b.label}</button>
  `).join("");
  dayFilters.querySelectorAll("[data-day]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.day = btn.dataset.day;
      renderFilters();
      renderDays();
    });
  });
}

function filteredDays() {
  return DAYS
    .filter(d => state.day === "all" || d.id === state.day)
    .map(d => ({ ...d, events: d.events.filter(e => state.type === "all" || e.type === state.type) }))
    .filter(d => d.events.length > 0);
}

function renderDays() {
  const days = filteredDays();
  if (!days.length) {
    daySections.innerHTML = `<div class="empty-state panel"><h3>No hay actividades con este filtro</h3><p>Prueba con otro día o tipo de actividad.</p></div>`;
    return;
  }

  daySections.innerHTML = days.map(day => `
    <section class="day-block" id="day-${day.id}">
      <div class="day-header panel">
        <div>
          <p class="panel-kicker">${day.shortDay}</p>
          <h3>${day.day}</h3>
          <p class="day-subtitle">${day.subtitle}</p>
        </div>
        <div class="day-meta">
          <span class="day-chip">${day.events.length} actividad${day.events.length !== 1 ? "es" : ""}</span>
          <span class="day-chip">${day.photos.length} evidencia${day.photos.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      <div class="day-content">
        <div class="events-column">
          ${day.events.map(e => `
            <article class="event ${e.type === "Taller" ? "workshop" : ""}">
              <div class="event-body">
                <span class="event-type">${e.type}</span>
                <h4>${e.title}</h4>
                <p class="speaker">${e.speaker}</p>
                <p class="event-place"><span>Lugar:</span> ${e.place}</p>
                <p class="reflection"><strong>Lo que me llevé:</strong> ${e.reflection}</p>
                <div class="event-insights">
                  <div class="insight-item">
                    <span>Conclusión</span>
                    <p>${e.conclusion}</p>
                  </div>
                  <div class="insight-item">
                    <span>Puntos de interés</span>
                    <p>${e.interest}</p>
                  </div>
                  <div class="insight-item personal-challenge">
                    <span>Reto personal</span>
                    <p>${e.challenge}</p>
                  </div>
                </div>
              </div>
            </article>
          `).join("")}
        </div>

        <aside class="evidence-column panel">
          <p class="panel-kicker">Evidencias</p>
          <h4>Recuerdos del día</h4>
          ${day.photos.length ? `
            <div class="photo-grid">
              ${day.photos.map((src, i) => {
                const safeSrc = encodeURI(src);
                return `
                <button class="photo-card" type="button" data-photo="${safeSrc}" data-caption="${day.day} · Evidencia ${i + 1}">
                  <img src="${safeSrc}" alt="Evidencia ${i + 1} de ${day.day}" loading="eager" decoding="async" onerror="this.onerror=null;this.closest('.photo-card').classList.add('img-missing');this.alt='No se pudo cargar la imagen';">
                  <span class="photo-zoom">Ver</span>
                </button>`;
              }).join("")}
            </div>
          ` : `
            <p class="no-photos">No agregué fotos para este día, pero la actividad quedó registrada en mi bitácora.</p>
          `}
        </aside>
      </div>
    </section>
  `).join("");

  bindLightboxTriggers();
}

typeFilter.addEventListener("change", e => {
  state.type = e.target.value;
  renderDays();
});

/* Lightbox */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
let currentPhotos = [];
let currentIndex = 0;

function bindLightboxTriggers() {
  document.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", () => {
      const grid = card.closest(".photo-grid");
      currentPhotos = [...grid.querySelectorAll(".photo-card")].map(c => ({ src: c.dataset.photo, caption: c.dataset.caption }));
      currentIndex = currentPhotos.findIndex(p => p.src === card.dataset.photo);
      openLightbox();
    });
  });
}

function openLightbox() {
  const item = currentPhotos[currentIndex];
  if (!item) return;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  document.body.style.overflow = "";
}
function moveLightbox(dir) {
  currentIndex = (currentIndex + dir + currentPhotos.length) % currentPhotos.length;
  openLightbox();
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => moveLightbox(-1));
lightboxNext.addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") moveLightbox(-1);
  if (e.key === "ArrowRight") moveLightbox(1);
});

/* Navi pet */
const naviPet = document.getElementById("naviPet");
const naviSounds = [
  "navi-pet/Voicy_Hello.mp3",
  "navi-pet/Voicy_Look.mp3",
  "navi-pet/Voicy_Navi - Hey.mp3",
  "navi-pet/Voicy_Navi Sounds.mp3",
  "navi-pet/Voicy_Watch Out.mp3"
].map(src => {
  const audio = new Audio(encodeURI(src));
  audio.preload = "auto";
  audio.volume = 0.8;
  return audio;
});

if (naviPet) {
  naviPet.addEventListener("click", () => {
    naviPet.classList.remove("is-bouncing");
    // force reflow to restart animation
    void naviPet.offsetWidth;
    naviPet.classList.add("is-bouncing");

    const sound = naviSounds[Math.floor(Math.random() * naviSounds.length)];
    try {
      sound.currentTime = 0;
      const playPromise = sound.play();
      if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {});
    } catch (_) {}
  });

  naviPet.addEventListener("animationend", (e) => {
    if (e.target.classList && e.target.classList.contains("navi-img")) {
      naviPet.classList.remove("is-bouncing");
    }
  });
}

/* Script principal de la bitácora */

renderStats();
renderFilters();
renderDays();
