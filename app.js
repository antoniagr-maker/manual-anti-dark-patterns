/* ==========================================================================
   Manual Anti-Dark Patterns — Datos exactos del prototipo y lógica SPA pura
   ==========================================================================
   Ruta base para tus capturas (carpeta "imagenes/" del proyecto).
   ========================================================================== */
const IMAGES_BASE_PATH = "imagenes/";

/* --------------------------------------------------------------------------
   1. Familias de patrones (5 familias / 63 patrones en total)
   -------------------------------------------------------------------------- */
const FAMILIES = {
  dp: {
    id: "dp",
    shortLabel: "DP",
    tocLabel: "Dark patterns",
    title: "Dark patterns",
    singularLabel: "Dark Pattern",
    theme: "dark-pattern",
    buttonClass: "btn-dp",
    expectedCount: 18,
    summary:
      "Son tácticas de diseño creadas para engañar o manipular al usuario usando jerarquía, contraste y microtexto. Para un diseñador, conocerlos es clave para auditar interfaces con ojo crítico, evitar dañar la confianza de las personas y prevenir prácticas que pueden infringir leyes de consumo.",
  },
  bp: {
    id: "bp",
    shortLabel: "BP",
    tocLabel: "Bright patterns",
    title: "Bright patterns",
    singularLabel: "Bright Pattern",
    theme: "ethical",
    buttonClass: "btn-ethical",
    expectedCount: 14,
    summary:
      "Son patrones éticos basados en la transparencia y la fricción positiva, que introducen pausas para desacelerar decisiones impulsivas. Para un diseñador, demuestran que quitar toda fricción no siempre es lo correcto y ayudan a proteger el bienestar real del usuario.",
  },
  fp: {
    id: "fp",
    shortLabel: "FP",
    tocLabel: "Fair patterns",
    title: "Fair patterns",
    singularLabel: "Fair Pattern",
    theme: "ethical",
    buttonClass: "btn-ethical",
    expectedCount: 7,
    summary:
      "Es un marco de diseño justo y simétrico donde aceptar y rechazar tienen las mismas condiciones y facilidad. Para un diseñador, traduce la ética y la ley en reglas concretas de interfaz que permiten defender decisiones honestas frente a un equipo.",
  },
  calm: {
    id: "calm",
    shortLabel: "Calm",
    tocLabel: "Calm patterns",
    title: "Calm patterns",
    singularLabel: "Calm Pattern",
    theme: "ethical",
    buttonClass: "btn-ethical",
    expectedCount: 14,
    summary:
      "Son principios enfocados en reducir la ansiedad y la fatiga cognitiva evitando el ruido visual y las prisas. Para un diseñador, enseñan que la atención es limitada y permiten crear interfaces ordenadas, legibles y tranquilas.",
  },
  consentful: {
    id: "consentful",
    shortLabel: "Consentful",
    tocLabel: "Consentful patterns",
    title: "Consentful patterns",
    singularLabel: "Consentful Pattern",
    theme: "ethical",
    buttonClass: "btn-ethical",
    expectedCount: 10,
    summary:
      "Son patrones de consentimiento explícito, oportuno y reversible para dar control real sobre los datos personales. Para un diseñador, dejan claro que una casilla premarcada no basta y obligan a diseñar momentos de decisión transparentes que generan confianza.",
  },
};

/* --------------------------------------------------------------------------
   2. Intro narrativa y guía de navegación
   -------------------------------------------------------------------------- */
const INTRO_DATA = {
  title: "Manual Anti-Dark Patterns",
  subtitle: "Cada vez que haces clic en “Aceptar”, ¿realmente estás decidiendo tú?",
  paragraphs: [
    "Desde que existen las pantallas digitales, las plataformas diseñan estrategias invisibles para guiar nuestra atención, nuestras compras y nuestros datos. En 2010, Harry Brignull puso nombre a una práctica que ya circulaba en silencio: los Dark Patterns (o patrones oscuros), decisiones de diseño construidas para manipular a las personas en beneficio de las empresas.",
    "Pero el diseño también puede hacer lo contrario. Frente a la manipulación, distintos investigadores y estudios han desarrollado contrapartes éticas —Bright, Fair, Calm y Consentful Patterns— que devuelven la claridad, la pausa y el control a quien usa la interfaz.",
  ],
  guideTitle: "Cómo navegar este manual",
  guideItems: [
    {
      label: "Patrones éticos vs Dark Patterns:",
      text: "Explora los 18 patrones oscuros lado a lado con sus alternativas éticas para entender qué cambia en pantalla.",
      href: "#comparaciones",
    },
    {
      label: "Todos los patrones:",
      text: "Despliega cualquier familia en la tabla de contenido y haz clic en un número para saltar directamente a ese patrón dentro del listado general.",
      href: null,
    },
    {
      label: "Aportes:",
      text: "Revisa las fuentes originales, autores y marcos de referencia que sostienen este catálogo.",
      href: "#aportes",
    },
  ],
  toolsBridge:
    "Para leer cualquier interfaz con criterio, este manual se apoya en dos herramientas base que encontrarás aquí mismo a continuación: las 10 capas gráficas y los 4 lentes de análisis.",
};

/* --------------------------------------------------------------------------
   3. 10 capas gráficas
   -------------------------------------------------------------------------- */
const TEN_LAYERS_INTRO =
  "El modelo de 10 capas gráficas descompone la interfaz en variables gráficas, lingüísticas e interactivas observables en pantalla. Esta taxonomía vincula la intención estratégica subyacente del patrón (Back) con los mecanismos de representación que la ejecutan (Front), permitiendo auditar manipulaciones y especificar contrapartes éticas verificables.";

const TEN_LAYERS = [
  {
    id: 1,
    name: "Contenido",
    description:
      "La información que se entrega o se omite antes de decidir (condiciones, costos reales, alcance de datos).",
    question:
      "¿Están todos los datos relevantes visibles desde el inicio sin letras chicas ni omisiones?",
  },
  {
    id: 2,
    name: "Microtexto",
    description:
      "El tono, la claridad y la carga emocional de etiquetas, botones, avisos y mensajes de error.",
    question:
      "¿El texto informa con neutralidad o usa culpa, ambigüedad y jerga para inducir una opción?",
  },
  {
    id: 3,
    name: "Jerarquía",
    description:
      "El orden de lectura, el peso visual y la prominencia relativa entre opciones en pantalla.",
    question:
      "¿La acción principal del usuario y su alternativa tienen pesos equilibrados y lógicos?",
  },
  {
    id: 4,
    name: "Color y contraste",
    description:
      "La legibilidad, la temperatura cromática y el uso de acentos para destacar o camuflar elementos.",
    question:
      "¿Se oculta información con bajo contraste o se satura el color para forzar un clic?",
  },
  {
    id: 5,
    name: "Forma",
    description:
      "La apariencia del componente (botón sólido vs. enlace plano, casilla, tarjeta) y la expectativa de acción que genera.",
    question:
      "¿Opciones equivalentes (aceptar/rechazar) comparten la misma forma y facilidad de interacción?",
  },
  {
    id: 6,
    name: "Posición y espaciado",
    description:
      "La ubicación en pantalla, la proximidad entre elementos y el aire visual para evitar clics accidentales o fatiga.",
    question:
      "¿Los controles están donde el usuario espera encontrarlos y con separación suficiente?",
  },
  {
    id: 7,
    name: "Estado inicial",
    description:
      "La configuración predeterminada del sistema antes de que el usuario interactúe (casillas, filtros, suscripciones).",
    question:
      "¿Los valores por defecto son neutrales/protectores o vienen premarcados a favor de la empresa?",
  },
  {
    id: 8,
    name: "Secuencia y flujo",
    description:
      "La cantidad de pasos, el ritmo de revelación de datos y la fricción necesaria para avanzar o retroceder.",
    question:
      "¿Cancelar o rechazar toma la misma cantidad de pasos que aceptar o suscribirse?",
  },
  {
    id: 9,
    name: "Movimiento y temporalidad",
    description:
      "Las animaciones, transiciones, temporizadores y alertas que alteran la percepción de urgencia o atención.",
    question:
      "¿El movimiento comunica causa-efecto o mete presión artificial y distracción?",
  },
  {
    id: 10,
    name: "Retroalimentación",
    description:
      "La respuesta inmediata, predecible y verificable del sistema tras cada acción del usuario.",
    question:
      "¿El sistema confirma con claridad qué ocurrió y qué pasará después sin generar incertidumbre?",
  },
];

/* --------------------------------------------------------------------------
   4. 4 lentes de análisis (con enlaces a los PDFs locales en docs/)
   -------------------------------------------------------------------------- */
const DOC_PDFS = {
  lechevalier: "./docs/lechevalier-potel-saville-2025.pdf.pdf",
  brignull: "./docs/brignull-2023.pdf.pdf",
  gray: "./docs/gray-et-al-2018.pdf.pdf",
};

const pdfLink = (href, label) =>
  `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; text-underline-offset: 3px; color: inherit;">${escapeHtml(label)}</a>`;

const LENSES_INTRO =
  "Para comprender por qué funcionan los dark patterns —y contar con argumentos sólidos al proponer alternativas éticas frente a un equipo, cliente o empresa—, Harry Brignull (Deceptive Patterns, 2023) propone abordarlos desde cuatro perspectivas complementarias: el diseño de UI e ingeniería, la psicología y la interacción humano-computador (HCI), la ética y el marco legal.";

const FOUR_LENSES = [
  {
    id: "mecanica",
    title: '1. Perspectiva económica y de UI: del "ganar el clic" a la Loyalty by Design',
    html: `
      <p>El argumento más fuerte frente a una empresa es demostrar que los dark patterns solo ofrecen incentivos económicos a corto plazo, pero destruyen valor sostenible:</p>
      <ul>
        <li><strong>Fricción y abandono silencioso:</strong> Un estudio del sector editorial citado en ${pdfLink(DOC_PDFS.lechevalier, "Fairness by design: Combatting deceptive AI-driven interfaces (Lechevalier y Potel-Saville, 2025)")} muestra que, hartos de renovaciones automáticas ocultas, entre el 24 % y el 36 % de los usuarios prefieren renunciar por completo al servicio; en cambio, se suscriben mucho más fácilmente cuando se les informa con claridad que la suscripción no se renueva automáticamente.</li>
        <li><strong>Destrucción de confianza:</strong> Los usuarios expuestos a dark patterns expresan un 50 % menos de confianza en la marca afectada.</li>
        <li><strong>El concepto clave para empresas — Loyalty by Design:</strong> La OCDE advierte que restaurar la confianza es vital para la sostenibilidad del mercado digital, dando origen al principio de lealtad por diseño (loyalty by design), que reconcilia crecimiento, confianza y sostenibilidad.</li>
        <li><strong>Alternativas viables, no solo quejas:</strong> En ${pdfLink(DOC_PDFS.lechevalier, "Fairness by design: Combatting deceptive AI-driven interfaces")} se subraya que, para ser escuchados por las plataformas y desarrolladores, hay que ofrecer alternativas de diseño viables (como los prototipos de Fair Patterns), demostrando en pantalla que la simetría visual y la claridad también convierten.</li>
      </ul>
    `,
  },
  {
    id: "legal",
    title: "2. Perspectiva legal: el fin de la impunidad por imitación",
    html: `
      <p>En ${pdfLink(DOC_PDFS.brignull, "Deceptive Patterns: Exposing the Tricks Tech Companies Use to Control You (Harry Brignull, 2023)")} se explica que muchas empresas copiaban patrones oscuros simplemente porque sus competidores ganaban dinero sin consecuencias legales. Hoy ese argumento dejó de ser válido:</p>
      <ul>
        <li><strong>Endurecimiento regulatorio:</strong> Además del GDPR, la DSA, la DMA, la CPRA y la CPA, el Artículo 5 del AI Act prohíbe explícitamente técnicas manipulativas o subliminales que distorsionen la decisión del usuario, y la Comisión Europea impulsa una futura Digital Fairness Act.</li>
        <li><strong>El diseño como escudo de cumplimiento:</strong> El informe de la CMA del Reino Unido y ${pdfLink(DOC_PDFS.lechevalier, "Fairness by design: Combatting deceptive AI-driven interfaces")} plantean el principio de Fairness by Design como una herramienta donde el diseño trabaja junto a la ley. Para una empresa, adoptar fair patterns reduce el riesgo de sanciones y litigios futuros.</li>
      </ul>
    `,
  },
  {
    id: "psicologia",
    title: "3. Perspectiva psicológica y de HCI: la trampa de las métricas actuales",
    html: `
      <p>En ${pdfLink(DOC_PDFS.gray, "The Dark (Patterns) Side of UX Design (Gray et al., 2018)")} se explica por qué las métricas internas de las empresas suelen engañarlas:</p>
      <ul>
        <li><strong>Usabilidad ilusoria:</strong> Algunos dark patterns obtienen buenos resultados en pruebas si solo se miden criterios centrados en el accionista (como la tasa de conversión), pero sabotean los golfos de ejecución y evaluación del usuario, dejándolo "volando a ciegas" o culpándose a sí mismo por no entender la interfaz.</li>
        <li><strong>Cómo cambiar la conversación:</strong> Si no se varían los métodos de evaluación, los flujos obstruidos permanecen invisibles. Por eso, el diseñador puede proponer pruebas centradas en el ser humano (como la norma ISO que guía los fair patterns) y auditorías objetivas —como las 10 capas gráficas o los estándares WCAG— para demostrar que la carga cognitiva y la frustración dañan la experiencia global.</li>
      </ul>
    `,
  },
  {
    id: "etica",
    title: "4. Perspectiva ética: el diseñador como arquitecto de decisiones y líder",
    html: `
      <p>Tanto ${pdfLink(DOC_PDFS.gray, "The Dark (Patterns) Side of UX Design (Gray et al., 2018)")} como ${pdfLink(DOC_PDFS.lechevalier, "Fairness by design: Combatting deceptive AI-driven interfaces (Lechevalier y Potel-Saville, 2025)")} dan respaldo al rol político y profesional del diseñador dentro de la organización:</p>
      <ul>
        <li><strong>Arquitectos de elección:</strong> Toda interfaz inevitablemente influye en el comportamiento; por eso los diseñadores son "arquitectos de decisiones" y deben asumir la responsabilidad sobre el entorno que construyen.</li>
        <li><strong>Carácter y liderazgo de diseño:</strong> Gray et al. proponen que el diseñador cultive su carácter ético y ejerza liderazgo de diseño (design leadership), levantando la voz frente a presiones comerciales injustificadas —en la línea de manifiestos históricos como First Things First o la Copenhagen Letter—.</li>
      </ul>
    `,
  },
];

/* --------------------------------------------------------------------------
   5. Aportes (texto exacto del prototipo, pág. 1)
   -------------------------------------------------------------------------- */
const SOURCES_INTRO =
  "El corpus teórico y normativo de este manual sistematiza investigaciones primarias, taxonomías de referencia y catálogos especializados para cada familia de patrones analizada:";

const SOURCES_DATA = [
  {
    category: "DARK PATTERN / DECEPTIVE PATTERNS",
    entries: [
      {
        url: "https://deceptive.design/",
        author: "Plataforma principal de Deceptive Patterns (Harry Brignull).",
        contribution:
          "Repositorio central de definiciones, tipos de patrones engañosos, casos documentados y recursos de referencia.",
        why: "Fuente base para contrastar y actualizar la taxonomía de Dark Patterns del manual.",
      },
      {
        url: "https://deceptive.design/types/visual-interference/",
        author:
          "Fundador / Creador: Harry Brignull (quien acuñó el término dark patterns en 2010 y creó el sitio originalmente como darkpatterns.org, hoy Deceptive Patterns / Testimonium Ltd), junto a colaboraciones de investigación y desarrollo de la plataforma.",
        contribution:
          "Define y sistematiza la categoría de visual interference (interferencia visual), donde la interfaz oculta, oscurece o disfraza información relevante mediante bajo contraste, letra pequeña, diseño saturado o ubicaciones inesperadas.",
        why:
          "Permite ver ejemplos reales documentados (Hall of Shame), referencias académicas/legales vinculadas al patrón y cómo se explica el engaño desde la expectativa rota del usuario.",
      },
    ],
  },
  {
    category: "BRIGHT PATTERN",
    entries: [
      {
        url: "https://brightpatterns.org/",
        author: "Plataforma principal de Bright Patterns (Hauke Sandhaus).",
        contribution:
          "Catálogo central de patrones éticos y fricción positiva orientados al bienestar y la autonomía de las personas usuarias.",
        why: "Fuente base para contrastar alternativas responsables frente a mecánicas manipulativas.",
      },
      {
        url: "https://brightpatterns.org/bright-patterns-collection/healthy-alternative-5-a-day",
        author:
          "Fundador / Creador: Hauke Sandhaus (investigador que propuso el concepto de bright patterns y creó/mantiene brightpatterns.org).",
        contribution:
          "Define los bright patterns como soluciones de diseño que priorizan los objetivos genuinos y el bienestar del usuario por sobre las ganancias inmediatas o el consumo compulsivo, incluyendo el patrón Healthy alternative / 5-a-day (sugerir alternativas valiosas o de mayor calidad sin empujar al consumo automático).",
        why:
          "Explica con precisión cómo funciona este patrón en concreto y cómo se diferencia de las mecánicas diseñadas para capturar atención de forma indefinida.",
      },
    ],
  },
  {
    category: "FAIR PATTERN",
    entries: [
      {
        url: "https://www.aequitas-project.eu/news/fair-by-design-methodology/",
        author:
          "Fundador / Responsables: Proyecto de investigación europeo AEQUITAS (financiado bajo Horizonte Europa / AI4Europe, con participación de socios como ALLAI e ITI, entre otros).",
        contribution:
          "Qué aportó: Plantea un enfoque metodológico de fair-by-design para integrar criterios de equidad, prevención de sesgos y marcos socio-legales y técnicos desde el diseño de sistemas.",
        why:
          "Permite revisar el enfoque metodológico y el puente entre criterios técnicos, sociales y normativos para sostener decisiones de diseño justas.",
      },
      {
        url: "https://www.fairpatterns.ai/resources/library",
        author:
          "Fundador / Creadora: Marie Potel-Saville (fundadora y CEO de Fair Patterns y del estudio de innovación legal Amurabi).",
        contribution:
          "Desarrolla una taxonomía orientada a contramedidas (fair patterns) y una biblioteca de recursos enfocada en devolver agencia, claridad y equidad a las decisiones del usuario frente a prácticas manipuladoras o adictivas.",
        why:
          "Permite consultar directamente los criterios y ejemplos de contrapartes diseñadas para equilibrar opciones y proteger la elección informada del usuario.",
      },
    ],
  },
  {
    category: "CALM PATTERN",
    entries: [
      {
        url: "https://www.carrieharmancreative.co.nz/9-design-patterns-for-calm-focused-interfaces-in-a-noisy-world-with-real-world-examples/",
        author:
          "Fundador / Autoría: Publicado en Carrie Harman Creative (en el extracto consultado figura firmado por Mercedes; no se detalla un fundador distinto en el fragmento).",
        contribution:
          "Reúne nueve patrones de diseño orientados a interfaces calmas y enfocadas, reduciendo la carga cognitiva y el ruido visual con ejemplos reales.",
        why:
          "Muestra aplicaciones prácticas de diseño sereno y enfocado en escenarios reales donde los usuarios llegan saturados o con fatiga de atención.",
      },
      {
        url: "https://www.uxmatters.com/mt/archives/2025/05/designing-calm-ux-principles-for-reducing-users-anxiety.php",
        author:
          "Fundador / Autor: Escrito por Yuri Shapochka en la publicación UXmatters.",
        contribution:
          "Explica que el diseño calmado depende del comportamiento del sistema —como revelación progresiva, interacciones que permiten corregir sin castigo, retroalimentación predecible y tono claro— para reducir la ansiedad y devolver el control al usuario.",
        why:
          "Detalla los principios de interacción y comportamiento de interfaz que evitan generar tensión o incertidumbre en el usuario.",
      },
    ],
  },
  {
    category: "CONSENTFUL PATTERNS",
    entries: [
      {
        url: "https://catalogue.projectsbyif.com/",
        author:
          "Fundador / Creadora: Sarah Gold (fundadora y directora del estudio Projects by IF).",
        contribution:
          "Curaduría y catálogo de patrones orientados a construir servicios confiables, centrados en el consentimiento explícito, el control sobre los datos personales, la transparencia y la confianza de las personas.",
        why:
          "Permite explorar patrones clasificados por categorías (como dar o retirar consentimiento, acceso a datos o comprensión de decisiones/automatización) y ver cómo se representan en pantalla.",
      },
    ],
  },
  {
    category: "BIBLIOGRAFÍA Y MARCO DE LOS 4 LENTES DE ANÁLISIS",
    entries: [
      {
        url: "https://doi.org/10.1017/cfl.2025.10018",
        pdfUrl: DOC_PDFS.lechevalier,
        pdfLabel: "Abrir PDF local: lechevalier-potel-saville-2025.pdf.pdf",
        author:
          "Lechevalier, F., & Potel-Saville, M. (2025). Fairness by design: Combatting deceptive AI-driven interfaces. Cambridge Forum on AI: Law and Governance, 1, e31.",
        contribution:
          "Analiza el impacto comercial y ético de los patrones engañosos, los principios de Loyalty by Design y Fairness by Design, y la evidencia sobre pérdida de confianza y abandono de usuarios frente a renovaciones automáticas ocultas.",
        why: "Sustenta los argumentos económicos, éticos y regulatorios desarrollados en los lentes de análisis del manual.",
      },
      {
        url: null,
        pdfUrl: DOC_PDFS.brignull,
        pdfLabel: "Abrir PDF local: brignull-2023.pdf.pdf",
        author:
          "Brignull, H. (2023). Deceptive Patterns: Exposing the Tricks Tech Companies Use to Control You (Part One: Diving into the World of Deception).",
        contribution:
          "Propone el abordaje multidisciplinario de cuatro perspectivas (diseño de UI e ingeniería, psicología/HCI, ética y marco legal) y conceptualiza el paso del homo economicus al homo manipulable y el fin de la impunidad por imitación.",
        why: "Estructura la sección de 4 lentes de análisis y aporta el sustento sobre diseño por imitación, vulnerabilidad cognitiva y evolución regulatoria.",
      },
      {
        url: null,
        pdfUrl: DOC_PDFS.gray,
        pdfLabel: "Abrir PDF local: gray-et-al-2018.pdf.pdf",
        author:
          "Gray, C. M., Kou, Y., Battles, B., Hoggatt, J., & Toombs, A. L. (2018). The Dark (Patterns) Side of UX Design.",
        contribution:
          "Analiza cómo las métricas centradas en conversión pueden ocultar problemas de usabilidad (golfos de ejecución y evaluación) y defiende el rol ético y el liderazgo de diseño (design leadership).",
        why: "Respalda la perspectiva psicológica/HCI y la perspectiva ética sobre responsabilidad profesional del diseñador.",
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   6. Mapa exacto de imágenes PNG reales (imagenes/imagenes pagina web/)
      y helper para construir patrones con 3 capas exactas
   -------------------------------------------------------------------------- */
const WEB_IMAGES_BASE_PATH = "imagenes/imagenes%20pagina%20web/";
const encodeFileName = (fileName) => encodeURIComponent(fileName);

const PATTERN_IMAGES_MAP = {
  "dp-01": {
    main: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Acción forzada - Pantalla princapal.png")}`,
    layers: {
      1: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Acción forzada - CAPA 1 .png")}`,
      3: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Acción forzada - CAPA 3.png")}`,
      8: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Acción forzada - CAPA 8.png")}`,
    },
  },
  "dp-02": {
    main: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Anuncios disfrazados - Pantalla principal.png")}`,
    layers: {
      4: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Anuncios disfrazados - CAPA 4.png")}`,
      5: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Anuncios disfrazados - CAPA 5l.png")}`,
      6: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Anuncios disfrazados - CAPA 6.png")}`,
    },
  },
  "dp-03": {
    main: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confirmshaming - Pantalla principal.png")}`,
    layers: {
      2: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confirmshaming - CAPA 2.png")}`,
      3: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confirmshaming - CAPA 3.png")}`,
      4: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confirmshaming - CAPA 4.png")}`,
    },
  },
  "dp-04": {
    main: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confusión monetaria - Pantalla principal.png")}`,
    layers: {
      1: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confusión monetaria - CAPA 1.png")}`,
      2: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confusión monetaria - CAPA 2.png")}`,
      6: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Confusión monetaria - CAPA 3.png")}`,
    },
  },
  "dp-05": {
    main: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Costes ocultos - Pantalla prioncipal.png")}`,
    layers: {
      1: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Costes ocultos - CAPA 1.png")}`,
      6: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Costes ocultos - CAPA 6.png")}`,
      8: `${WEB_IMAGES_BASE_PATH}${encodeFileName("Costes ocultos - CAPA 8.png")}`,
    },
  },
};

function getPatternMainImage(id) {
  return PATTERN_IMAGES_MAP[id]?.main || `${IMAGES_BASE_PATH}${id}-principal.png`;
}

function getPatternLayerImage(id, layerId, index) {
  return PATTERN_IMAGES_MAP[id]?.layers?.[layerId] || `${IMAGES_BASE_PATH}${id}-capa-${index + 1}.png`;
}

function makePattern({ id, family, number, name, description, layers, counterpartOf = [], relatedIds = [] }) {
  return {
    id,
    family,
    familyLabel: FAMILIES[family].singularLabel,
    number,
    name,
    mainImage: getPatternMainImage(id),
    mainImageAlt: `Ejemplo de interfaz para ${name}`,
    description,
    layers: layers.map((layer, index) => ({
      layerId: layer[0],
      title: layer[1],
      zoomImage: getPatternLayerImage(id, layer[0], index),
      zoomAlt: `Recorte de zoom: ${layer[1]}`,
      explanation: layer[2],
    })),
    counterpartOf,
    relatedIds,
  };
}

/* --------------------------------------------------------------------------
   7. PATTERNS_DATA — Exactamente 63 patrones del prototipo actualizado:
      - 18 Dark Patterns       (dp-01  .. dp-18)  [pág. 6]
      - 14 Bright Patterns     (bp-01  .. bp-14)  [pág. 7]
      -  7 Fair Patterns       (fp-01  .. fp-07)  [pág. 8]
      - 14 Calm Patterns       (cp-01  .. cp-14)  [pág. 9]
      - 10 Consentful Patterns (csp-01 .. csp-10) [pág. 10]
   -------------------------------------------------------------------------- */
const PATTERNS_DATA = [
  /* ===================== 18 DARK PATTERNS (pág. 6) ===================== */
  makePattern({
    id: "dp-01",
    family: "dp",
    number: 1,
    name: "Acción forzada",
    description:
      "Obliga a la persona a realizar una tarea adicional o no deseada (como registrarse, compartir un enlace o aceptar un permiso) para poder acceder a una función básica que debería ser directa.",
    layers: [
      [1, "Capa 01 — Contenido", "Se oculta la información principal detrás de un requisito ajeno al objetivo de la compra, reduciendo la transparencia del servicio."],
      [3, "Capa 03 — Jerarquía", "El botón para completar la acción forzada ocupa el mayor peso visual, mientras que la opción para volver atrás o cerrar se minimiza."],
      [8, "Capa 08 — Secuencia y flujo", "El recorrido se bloquea intencionalmente con una barrera intermedia (por ejemplo, una pantalla de registro o descarga de app) antes de mostrar el contenido o el precio que el usuario pidió ver."],
    ],
  }),
  makePattern({
    id: "dp-02",
    family: "dp",
    number: 2,
    name: "Anuncios disfrazados",
    description:
      "Contenido pagado o promocional diseñado para parecer parte de la navegación orgánica, un resultado de búsqueda o un botón del propio sistema, confundiendo al usuario para que haga clic.",
    layers: [
      [4, "Capa 04 — Color y contraste", "La etiqueta que avisa que es \"Patrocinado\" o \"Publicidad\" suele tener bajo contraste o un tamaño muy pequeño para pasar desapercibida."],
      [5, "Capa 05 — Forma", "El anuncio imita exactamente los bordes, tipografías, tamaños y contenedores de los productos o menús reales del sitio para camuflarse como una opción neutral."],
      [6, "Capa 06 — Posición y espaciado", "Se inserta entre resultados orgánicos o junto a botones principales (como \"Continuar\" o \"Descargar\") para aprovechar la memoria muscular de navegación."],
    ],
  }),
  makePattern({
    id: "dp-03",
    family: "dp",
    number: 3,
    name: "Confirmshaming",
    description:
      "Utiliza lenguaje manipulador o culpabilizador en el botón de rechazo para que la persona sienta vergüenza, miedo o culpa si decide no aceptar una oferta o suscripción.",
    layers: [
      [2, "Capa 02 — Microtexto", "El enlace para declinar no es neutro (como \"No, gracias\"), sino frases diseñadas para incomodar: \"No, prefiero pagar el precio completo\" o \"Renuncio a ahorrar\"."],
      [3, "Capa 03 — Jerarquía", "La opción de aceptar aparece como un botón sólido y llamativo; la opción de rechazar queda como texto plano, pequeño y subordinado debajo."],
      [4, "Capa 04 — Color y contraste", "El botón positivo usa colores vibrantes de alto contraste, mientras que el enlace con confirmshaming suele ir en gris pálido para desincentivar su lectura y clic."],
    ],
  }),
  makePattern({
    id: "dp-04",
    family: "dp",
    number: 4,
    name: "Confusión monetaria",
    description:
      "Reemplaza el dinero real por monedas virtuales, puntos, gemas o créditos internos para que la persona pierda la noción exacta de cuánto dinero está gastando realmente.",
    layers: [
      [1, "Capa 01 — Contenido", "Se omite la equivalencia directa en moneda local (CLP $) en el momento de decidir, obligando al usuario a hacer cálculos mentales para entender el valor real."],
      [2, "Capa 02 — Microtexto", "Se utilizan términos lúdicos (\"canjea 2.500 monedas\" o \"gana créditos\") que suavizan el impacto emocional de un desembolso económico."],
      [6, "Capa 06 — Posición y espaciado", "La tabla de conversión o el precio real se separa visualmente del botón de pago, alejando la información crítica del punto de decisión."],
    ],
  }),
  makePattern({
    id: "dp-05",
    family: "dp",
    number: 5,
    name: "Costes ocultos",
    description:
      "Muestra un precio atractivo al inicio del recorrido y recién añade cargos obligatorios (envío, servicio, embalaje, impuestos) en el último paso del pago (drip pricing).",
    layers: [
      [1, "Capa 01 — Contenido", "La ficha del producto entrega información incompleta: el precio total real se fracciona y se retiene hasta que el usuario ya invirtió tiempo llenando sus datos."],
      [6, "Capa 06 — Posición y espaciado", "Los cargos adicionales aparecen al final del resumen, en bloques más pequeños o debajo del pliegue de lectura (below the fold), cuando la atención está puesta en el botón de pago."],
      [8, "Capa 08 — Secuencia y flujo", "Aprovecha el cansancio cognitivo del final del checkout para que la persona acepte el sobreprecio por no perder el tiempo invertido."],
    ],
  }),
  makePattern({
    id: "dp-06",
    family: "dp",
    number: 6,
    name: "Difícil de cancelar",
    description:
      "Facilita al extremo suscribirse o comprar (a menudo en un solo clic), pero convierte la baja o cancelación en un laberinto de pasos, esperas o cambios de canal.",
    layers: [
      [2, "Capa 02 — Microtexto", "Se insertan advertencias emocionales o ambiguas para frenar la decisión de salida (\"¿Seguro que quieres perder todos tus beneficios?\")."],
      [3, "Capa 03 — Jerarquía", "Los botones de \"Mantener mi plan\" o \"Pausar suscripción\" se destacan en grande; el enlace real para cancelar se esconde al final o en tipografía pequeña."],
      [8, "Capa 08 — Secuencia y flujo", "Rompe la simetría entre entrar y salir: suscribirse toma segundos en la web, mientras que cancelar exige múltiples pantallas de confirmación o llamar por teléfono."],
    ],
  }),
  makePattern({
    id: "dp-07",
    family: "dp",
    number: 7,
    name: "Diseño adictivo",
    description:
      "Implementa dinámicas de gamificación, recompensas variables y scroll sin fin para retener la atención el mayor tiempo posible e inducir compras o consumo compulsivo.",
    layers: [
      [4, "Capa 04 — Color y contraste", "Paletas hiperestimulantes, alertas en rojo brillante y badges llamativos que activan una respuesta de urgencia y atención inmediata."],
      [8, "Capa 08 — Secuencia y flujo", "Encadena micro-tareas (abrir cofres, reclamar cupones) que nunca terminan de cerrarse y devuelven al usuario al catálogo de compra."],
      [9, "Capa 09 — Movimiento y temporalidad", "Animaciones constantes, ruletas de premios, destellos y scroll infinito eliminan los puntos naturales de pausa donde la persona podría decidir detenerse."],
    ],
  }),
  makePattern({
    id: "dp-08",
    family: "dp",
    number: 8,
    name: "Escabullirse",
    description:
      "Añade productos, seguros, garantías extendidas o donaciones al carrito de forma silenciosa y sin que la persona lo haya solicitado conscientemente.",
    layers: [
      [1, "Capa 01 — Contenido", "El ítem agregado se mezcla con el listado principal de compra sin explicar claramente su impacto en el monto final."],
      [7, "Capa 07 — Estado inicial", "La opción extra viene agregada o marcada por defecto antes de que el usuario interactúe con la pantalla."],
      [10, "Capa 10 — Retroalimentación", "No existe una notificación clara ni confirmación explícita que avise \"Se ha añadido un seguro opcional a tu carrito\"."],
    ],
  }),
  makePattern({
    id: "dp-09",
    family: "dp",
    number: 9,
    name: "Escasez falsa",
    description:
      "Crea la ilusión de que un producto está por agotarse mediante mensajes de stock limitado que no reflejan la disponibilidad real del inventario.",
    layers: [
      [1, "Capa 01 — Contenido", "Se muestran cifras arbitrarias o fijas (\"¡Solo queda 1 unidad!\" o \"¡Últimas 2 disponibles!\") que permanecen iguales al recargar o días después."],
      [2, "Capa 02 — Microtexto", "Emplea un tono de alarma y pérdida inminente para reemplazar la evaluación racional del producto por miedo a quedarse sin él."],
      [4, "Capa 04 — Color y contraste", "El aviso de stock se destaca en rojo o naranjo intenso junto al botón de compra para captar el ojo antes que las especificaciones del producto."],
    ],
  }),
  makePattern({
    id: "dp-10",
    family: "dp",
    number: 10,
    name: "Frase engañosa",
    description:
      "Redacta preguntas, casillas o cláusulas usando dobles negaciones o frases ambiguas para que la persona seleccione justo lo contrario de lo que deseaba.",
    layers: [
      [2, "Capa 02 — Microtexto", "Construcciones confusas como \"Desmarca esta casilla si no deseas dejar de recibir ofertas\", que obligan a leer varias veces para entender el efecto real."],
      [6, "Capa 06 — Posición y espaciado", "Se ubica en bloques densos de texto o pegada a términos y condiciones donde el usuario suele escanear rápido sin detenerse."],
      [7, "Capa 07 — Estado inicial", "Suele combinarse con una casilla premarcada para que el error por lectura rápida termine beneficiando a la plataforma."],
    ],
  }),
  makePattern({
    id: "dp-11",
    family: "dp",
    number: 11,
    name: "Interferencia visual",
    description:
      "Manipula los elementos visuales de la interfaz para resaltar lo que le conviene a la empresa y volver casi invisible lo que beneficia al usuario (como configurar privacidad o rechazar extras).",
    layers: [
      [3, "Capa 03 — Jerarquía", "Se rompe el equilibrio visual: la opción comercial es un botón grande y sólido, mientras la alternativa es un enlace diminuto."],
      [4, "Capa 04 — Color y contraste", "Se usa contraste muy bajo (por ejemplo, texto gris claro sobre fondo blanco) en letras pequeñas o botones de rechazo para dificultar su detección."],
      [5, "Capa 05 — Forma", "Quita la apariencia de botón (sin borde, sin relleno) a la acción que la empresa quiere evitar, haciendo que no parezca clicable."],
    ],
  }),
  makePattern({
    id: "dp-12",
    family: "dp",
    number: 12,
    name: "Molestia reiterada",
    description:
      "Interrupciones repetitivas (ventanas emergentes, banners, pedidos de permiso) que insisten una y otra vez en una acción incluso después de que la persona ya dijo que no.",
    layers: [
      [8, "Capa 08 — Secuencia y flujo", "El flujo normal de lectura o compra se corta constantemente con pop-ups que obligan a cerrar el mismo aviso varias veces por sesión."],
      [9, "Capa 09 — Movimiento y temporalidad", "Los modales aparecen en momentos críticos o tras pocos segundos de navegación para desgastar la paciencia del usuario."],
      [10, "Capa 10 — Retroalimentación", "El sistema no recuerda ni respeta la decisión previa de rechazo (\"Cerrar\" solo posterga el aviso en vez de desactivarlo)."],
    ],
  }),
  makePattern({
    id: "dp-13",
    family: "dp",
    number: 13,
    name: "Obstrucción",
    description:
      "Hace que una tarea simple (comparar, revisar configuraciones, borrar datos) sea intencionalmente lenta, larga o difícil para que la persona se rinda antes de terminarla.",
    layers: [
      [2, "Capa 02 — Microtexto", "Usa nombres técnicos o poco intuitivos en los menús para que cueste encontrar la opción que se busca."],
      [6, "Capa 06 — Posición y espaciado", "Oculta los controles importantes en menús secundarios o al final del footer, lejos de los flujos principales."],
      [8, "Capa 08 — Secuencia y flujo", "Añade pasos intermedios innecesarios, menús escondidos en subniveles profundos o formularios extensos para tareas básicas."],
    ],
  }),
  makePattern({
    id: "dp-14",
    family: "dp",
    number: 14,
    name: "Preselección",
    description:
      "Presenta opciones opcionales (boletines, seguros, cookies de rastreo, suscripciones) ya marcadas por defecto para aprovechar la inercia de no cambiar nada.",
    layers: [
      [2, "Capa 02 — Microtexto", "El texto junto a la casilla suele minimizar el compromiso (\"Aceptar todo y continuar\") sin detallar qué implica realmente."],
      [6, "Capa 06 — Posición y espaciado", "Las casillas suelen agruparse cerca del botón principal de avance para que se confundan como requisitos obligatorios para continuar."],
      [7, "Capa 07 — Estado inicial", "El estado predeterminado favorece a la empresa (casillas con check activado o toggles encendidos) en lugar de partir en un estado neutral vacío."],
    ],
  }),
  makePattern({
    id: "dp-15",
    family: "dp",
    number: 15,
    name: "Prevención de comparaciones",
    description:
      "Dificulta comparar precios, tamaños o planes presentando la información de forma desordenada, incompleta o en unidades de medida distintas.",
    layers: [
      [1, "Capa 01 — Contenido", "Dos productos o planes equivalentes muestran datos incompatibles (uno por unidad, otro por kilo o por paquete) para impedir el cálculo rápido de cuál conviene."],
      [3, "Capa 03 — Jerarquía", "Se agrandan beneficios secundarios o descuentos porcentuales mientras se reduce el tamaño del precio unitario o las condiciones reales."],
      [6, "Capa 06 — Posición y espaciado", "Los atributos clave no se alinean en columnas o tablas consistentes, obligando a la persona a saltar entre distintas pestañas para comparar."],
    ],
  }),
  makePattern({
    id: "dp-16",
    family: "dp",
    number: 16,
    name: "Prueba social falsa",
    description:
      "Simula popularidad o actividad de otras personas (compras recientes, reseñas falsas, contadores de visitantes) para presionar la decisión mediante conformidad social.",
    layers: [
      [1, "Capa 01 — Contenido", "Muestra cifras de demanda o valoraciones sin fuente verificable ni contexto real sobre el periodo de medición."],
      [6, "Capa 06 — Posición y espaciado", "Los avisos se ubican cerca del botón de \"Añadir al carrito\" o en la esquina inferior izquierda para interrumpir la lectura con presión social."],
      [9, "Capa 09 — Movimiento y temporalidad", "Notificaciones flotantes que aparecen y desaparecen (\"Camila acaba de comprar esto hace 2 min\") para generar sensación de movimiento real en vivo."],
    ],
  }),
  makePattern({
    id: "dp-17",
    family: "dp",
    number: 17,
    name: "Suscripción oculta",
    description:
      "Inscribe a la persona en un cobro recurrente automático haciéndolo parecer una compra única, un envío gratis o una prueba sin compromiso claro.",
    layers: [
      [1, "Capa 01 — Contenido", "La frecuencia del cobro, la fecha de renovación y el monto posterior se omiten o se esconden en la letra chica."],
      [4, "Capa 04 — Color y contraste", "Los detalles de la renovación automática se muestran en texto pequeño y de bajo contraste frente al gran titular de \"Prueba gratis\"."],
      [10, "Capa 10 — Retroalimentación", "El sistema confirma la transacción como un éxito normal sin destacar ni recordar que habrá cargos automáticos en el futuro."],
    ],
  }),
  makePattern({
    id: "dp-18",
    family: "dp",
    number: 18,
    name: "Urgencia falsa",
    description:
      "Utiliza cuentas regresivas o mensajes de vencimiento inminente que se reinician o no son reales para impedir que la persona se tome tiempo para pensar antes de comprar.",
    layers: [
      [2, "Capa 02 — Microtexto", "Mensajes apremiantes como \"¡Tu descuento expira en 04:59!\" o \"Reserva válida solo por unos minutos\"."],
      [4, "Capa 04 — Color y contraste", "Uso de rojo intenso o fondos destacados que rompen la calma de la pantalla y fuerzan la atención hacia el reloj antes que hacia el producto."],
      [9, "Capa 09 — Movimiento y temporalidad", "Relojes en cuenta regresiva en vivo que introducen presión temporal artificial y se resetean al recargar la página o volver al carrito."],
    ],
  }),

  /* ===================== 14 BRIGHT PATTERNS (pág. 7) ===================== */
  makePattern({
    id: "bp-01",
    family: "bp",
    number: 1,
    name: "Desacelerar",
    description:
      "Introduce una pausa intencional (fricción positiva) en momentos de alta emoción o gasto para que la persona pueda reflexionar con calma antes de confirmar la compra, en lugar de presionarla a decidir rápido.",
    layers: [
      [2, "Capa 02 — Microtexto", "Utiliza preguntas neutras y reflexivas (ej. \"¿Necesitas este producto hoy? Puedes guardarlo para después\") en vez de alertas apremiantes."],
      [8, "Capa 08 — Secuencia y flujo", "Ofrece un paso claro de revisión del carrito donde es igual de fácil guardar el producto en favoritos o salir que continuar al pago."],
      [9, "Capa 09 — Movimiento y temporalidad", "Elimina cuentas regresivas artificiales y reemplaza el ritmo acelerado por una pausa breve o un recordatorio sereno antes del pago final."],
    ],
    counterpartOf: ["Difícil de cancelar", "Obstrucción"],
    relatedIds: ["dp-06", "dp-13", "dp-18"],
  }),
  makePattern({
    id: "bp-02",
    family: "bp",
    number: 2,
    name: "Escotilla de escape",
    description:
      "Ofrece siempre una salida rápida, visible y directa desde cualquier flujo, suscripción o ventana emergente, respetando la libertad de la persona para irse sin trabas.",
    layers: [
      [3, "Capa 03 — Jerarquía", "El botón de \"Salir\", \"Cerrar\" o \"Cancelar\" tiene un peso visual claro y fácil de encontrar, sin esconderse detrás de opciones secundarias."],
      [5, "Capa 05 — Forma", "La salida se diseña como un control reconocible (botón claro o ícono de cierre X estándar) en lugar de un texto plano disimulado."],
      [8, "Capa 08 — Secuencia y flujo", "Permite abandonar un proceso o dar de baja un servicio en un máximo de pasos equivalente al que tomó entrar o suscribirse."],
    ],
    counterpartOf: ["Confusión monetaria"],
    relatedIds: ["dp-06", "dp-13", "dp-17"],
  }),
  makePattern({
    id: "bp-03",
    family: "bp",
    number: 3,
    name: "Transparencia de costos reales",
    description:
      "Muestra siempre el valor económico en dinero real (CLP $) desde el primer momento, evitando monedas virtuales, puntos confusos o equivalencias difíciles de calcular.",
    layers: [
      [1, "Capa 01 — Contenido", "Presenta el precio exacto en moneda local junto a cualquier programa de puntos o beneficio, para que el usuario entienda de inmediato cuánto dinero saldrá de su bolsillo."],
      [2, "Capa 02 — Microtexto", "Usa lenguaje directo y financiero (\"Total a pagar: $19.990 CLP\") en lugar de términos lúdicos que minimizan el gasto."],
      [6, "Capa 06 — Posición y espaciado", "Coloca el monto real justo al lado del botón de acción principal para que esté visible en el mismo instante en que se toma la decisión."],
    ],
    counterpartOf: ["Confusión monetaria"],
    relatedIds: ["dp-04", "dp-05"],
  }),
  makePattern({
    id: "bp-04",
    family: "bp",
    number: 4,
    name: "Etiqueta nutricional de precios",
    description:
      "Desglosa todos los costos obligatorios y opcionales (producto, envío, impuestos, tarifas de servicio) en un formato estandarizado y legible desde el inicio, tal como una tabla nutricional en un alimento.",
    layers: [
      [1, "Capa 01 — Contenido", "Entrega la información completa y sin letra chica desde la ficha del producto y en el resumen del carrito, eliminando sorpresas en el último paso."],
      [4, "Capa 04 — Color y contraste", "Todos los valores (incluidos despachos o cargos extras) usan el mismo nivel de legibilidad y contraste alto (4.5:1 o superior)."],
      [6, "Capa 06 — Posición y espaciado", "Ordena cada cargo en filas limpias y alineadas, con el total final destacado y siempre visible antes de pedir datos de tarjeta."],
    ],
    counterpartOf: ["Costes ocultos"],
    relatedIds: ["dp-05", "dp-15"],
  }),
  makePattern({
    id: "bp-05",
    family: "bp",
    number: 5,
    name: "Consentimiento simple y claro",
    description:
      "Redacta las opciones de elección, privacidad o suscripción usando frases directas, afirmativas y en lenguaje cotidiano, evitando dobles negaciones o tecnicismos confusos.",
    layers: [
      [2, "Capa 02 — Microtexto", "Cambia frases enredadas por afirmaciones claras (ej. \"Deseo recibir ofertas por correo\") que describen exactamente qué pasará al marcar la casilla."],
      [7, "Capa 07 — Estado inicial", "Todas las opciones no obligatorias parten desmarcadas por defecto, exigiendo una acción consciente de la persona para activarlas."],
      [10, "Capa 10 — Retroalimentación", "Tras aceptar o rechazar, el sistema confirma de forma clara qué quedó activado y dónde se puede cambiar después."],
    ],
    counterpartOf: ["Frase engañosa"],
    relatedIds: ["dp-01", "dp-04", "dp-10"],
  }),
  makePattern({
    id: "bp-06",
    family: "bp",
    number: 6,
    name: "Simplifícalo",
    description:
      "Reduce la complejidad innecesaria de formularios, ajustes y procesos importantes para que la persona pueda completar su objetivo (comparar, configurar privacidad, pedir ayuda) con el mínimo esfuerzo cognitivo.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Destaca únicamente la información esencial en cada paso, evitando saturar la pantalla con elementos secundarios que distraen."],
      [6, "Capa 06 — Posición y espaciado", "Agrupa opciones relacionadas con suficiente espacio en blanco para facilitar un escaneo visual rápido y cómodo."],
      [8, "Capa 08 — Secuencia y flujo", "Elimina pantallas de relleno y trámites artificiales, llevando al usuario directo a la acción que vino a realizar."],
    ],
    counterpartOf: ["Obstrucción"],
    relatedIds: ["dp-10", "dp-13"],
  }),
  makePattern({
    id: "bp-07",
    family: "bp",
    number: 7,
    name: "Opción neutra por defecto",
    description:
      "Deja las casillas, selectores y filtros en un estado inicial imparcial sin preseleccionar la alternativa que más beneficia económicamente a la empresa.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Las opciones \"Sí\" y \"No\" se presentan con igual tamaño y peso visual para no empujar una respuesta automática."],
      [7, "Capa 07 — Estado inicial", "Ningún seguro, donación, suscripción ni cookie opcional viene marcado de antemano antes de que la persona interactúe."],
      [10, "Capa 10 — Retroalimentación", "El botón de continuar solo refleja el valor de lo que el usuario seleccionó explícitamente."],
    ],
    counterpartOf: ["Obstrucción"],
    relatedIds: ["dp-14"],
  }),
  makePattern({
    id: "bp-08",
    family: "bp",
    number: 8,
    name: "Recordatorios de uso y tiempo",
    description:
      "Avisa con calma cuánto tiempo lleva la persona navegando o cuánto ha acumulado en el carrito, devolviéndole la conciencia de su atención y presupuesto.",
    layers: [
      [2, "Capa 02 — Microtexto", "Usa un tono amable y sin juicios (\"Llevas 20 minutos explorando, ¿quieres guardar tu selección?\")."],
      [4, "Capa 04 — Color y contraste", "Se presenta con colores serenos que acompañan sin generar alarma ni interrumpir bruscamente la lectura."],
      [9, "Capa 09 — Movimiento y temporalidad", "Inserta avisos suaves y periódicos (sin animaciones estridentes) que crean puntos naturales de pausa."],
    ],
    relatedIds: ["dp-07"],
  }),
  makePattern({
    id: "bp-09",
    family: "bp",
    number: 9,
    name: "Comparación justa y estandarizada",
    description:
      "Presenta precios, planes, tallas o características en las mismas unidades de medida y en columnas alineadas para que comparar sea rápido y real.",
    layers: [
      [1, "Capa 01 — Contenido", "Incluye siempre el precio por unidad de medida (por kilo, litro o unidad) en productos equivalentes."],
      [3, "Capa 03 — Jerarquía", "No infla beneficios secundarios ni oculta condiciones importantes de los planes más económicos."],
      [6, "Capa 06 — Posición y espaciado", "Alinea atributos clave en una tabla consistente sin obligar al usuario a saltar entre distintas pestañas."],
    ],
    relatedIds: ["dp-15"],
  }),
  makePattern({
    id: "bp-10",
    family: "bp",
    number: 10,
    name: "Aviso previo de cobro o renovación",
    description:
      "Notifica con anticipación y claridad cuándo se realizará un cobro automático, cuándo vence una prueba gratuita o si cambiará el valor de una suscripción.",
    layers: [
      [1, "Capa 01 — Contenido", "Incluye el monto posterior a la prueba gratis y el enlace directo para cancelar si la persona decide no continuar."],
      [4, "Capa 04 — Color y contraste", "La información de renovación mantiene el mismo contraste y tamaño legible que el titular de la oferta."],
      [10, "Capa 10 — Retroalimentación", "Muestra un resumen claro con la fecha exacta del próximo cargo antes de confirmar cualquier suscripción."],
    ],
    relatedIds: ["dp-17"],
  }),
  makePattern({
    id: "bp-11",
    family: "bp",
    number: 11,
    name: "Simetría en las opciones",
    description:
      "Diseña los botones de aceptar y rechazar con el mismo protagonismo visual, facilidad de clic y ubicación lógica para garantizar una decisión libre.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Ambos controles comparten escala y peso tipográfico equilibrados."],
      [4, "Capa 04 — Color y contraste", "Ninguna de las dos opciones se oculta con bajo contraste ni se vuelve ilegible."],
      [5, "Capa 05 — Forma", "Tanto \"Aceptar\" como \"Rechazar\" tienen formato de botón real reconocible, en vez de dejar uno como botón y otro como enlace escondido."],
    ],
    relatedIds: ["dp-03", "dp-11"],
  }),
  makePattern({
    id: "bp-12",
    family: "bp",
    number: 12,
    name: "Desglose de privacidad granular",
    description:
      "Permite elegir por separado qué datos se comparten y con qué fin (cookies necesarias, analítica, publicidad), en lugar de forzar un \"Aceptar todo\".",
    layers: [
      [2, "Capa 02 — Microtexto", "Explica en una línea sencilla qué hace cada permiso sin jerga legal técnica."],
      [7, "Capa 07 — Estado inicial", "Solo las funciones estrictamente necesarias parten activas; el resto inicia desactivado."],
      [8, "Capa 08 — Secuencia y flujo", "Los controles granulares están accesibles en el primer nivel sin esconderlos detrás de submenús largos."],
    ],
    relatedIds: ["dp-01", "dp-14"],
  }),
  makePattern({
    id: "bp-13",
    family: "bp",
    number: 13,
    name: "Transparencia algorítmica y de recomendaciones",
    description:
      "Explica con claridad por qué se muestra un producto, anuncio o resultado destacado, diferenciando lo pagado de lo orgánico.",
    layers: [
      [2, "Capa 02 — Microtexto", "Indica de forma breve el criterio de ordenamiento (\"Ordenado por relevancia\" o \"Recomendado según tu búsqueda\")."],
      [4, "Capa 04 — Color y contraste", "La etiqueta que identifica publicidad usa alto contraste y tamaño legible."],
      [5, "Capa 05 — Forma", "Los anuncios patrocinados tienen un borde o etiqueta (Patrocinado) claramente distinta del contenido orgánico."],
    ],
    relatedIds: ["dp-02"],
  }),
  makePattern({
    id: "bp-14",
    family: "bp",
    number: 14,
    name: "Confirmación consciente y reversible",
    description:
      "Permite deshacer fácilmente una acción reciente (borrar un ítem, añadir un extra o cancelar un pedido reciente) y confirma los pasos irreversibles.",
    layers: [
      [2, "Capa 02 — Microtexto", "Detalla con claridad qué ocurrirá antes de confirmar acciones permanentes (\"Eliminarás este artículo de tu pedido\")."],
      [8, "Capa 08 — Secuencia y flujo", "El historial o carrito conserva el contexto para que un clic accidental no obligue a empezar todo de nuevo."],
      [10, "Capa 10 — Retroalimentación", "Tras una acción importante, muestra un aviso breve con la opción directa \"Deshacer\"."],
    ],
    counterpartOf: ["Costes ocultos"],
    relatedIds: ["dp-08"],
  }),

  /* ===================== 7 FAIR PATTERNS (pág. 8) ===================== */
  makePattern({
    id: "fp-01",
    family: "fp",
    number: 1,
    name: "Acción libre",
    description:
      "Ayuda a los usuarios a comprender el impacto de gastar dinero o compartir datos personales, permitiéndoles decidir con total libertad sin condicionamientos ocultos.",
    layers: [
      [1, "Capa 01 — Contenido", "Explica de forma transparente las consecuencias de cada acción antes de que la persona la ejecute."],
      [3, "Capa 03 — Jerarquía", "Mantiene visible y accesible la opción de continuar o salir sin presionar visualmente hacia una sola alternativa."],
      [8, "Capa 08 — Secuencia y flujo", "No bloquea el acceso a funciones básicas ni exige pasos forzados ajenos al objetivo del usuario."],
    ],
    relatedIds: ["dp-01", "dp-04"],
  }),
  makePattern({
    id: "fp-02",
    family: "fp",
    number: 2,
    name: "Experiencia de usuario justa",
    description:
      "La interfaz visual respeta las acciones y elecciones previstas por los usuarios, alineando lo que la persona espera hacer con lo que el sistema realmente ejecuta.",
    layers: [
      [3, "Capa 03 — Jerarquía", "No manipula tamaños ni posiciones para engañar al ojo hacia opciones que benefician solo a la plataforma."],
      [5, "Capa 05 — Forma", "Los botones, enlaces y controles tienen una apariencia coherente con su función real, sin disfrazar acciones."],
      [10, "Capa 10 — Retroalimentación", "Responde con exactitud a la intención del usuario sin desviar la interacción hacia resultados inesperados."],
    ],
    relatedIds: ["dp-11"],
  }),
  makePattern({
    id: "fp-03",
    family: "fp",
    number: 3,
    name: "Información adecuada",
    description:
      "Proporciona información suficiente para respaldar los objetivos del usuario sin inducir a error mediante la divulgación selectiva de datos.",
    layers: [
      [1, "Capa 01 — Contenido", "Entrega todos los datos relevantes (precios, condiciones, plazos, requisitos) de manera completa y sin omitir la letra chica."],
      [4, "Capa 04 — Color y contraste", "Garantiza que las condiciones y detalles importantes sean tan legibles como el titular principal."],
      [6, "Capa 06 — Posición y espaciado", "Ubica la información clave junto al elemento sobre el que se decide, nunca escondida al final de la página."],
    ],
    relatedIds: ["dp-05", "dp-08", "dp-09", "dp-15"],
  }),
  makePattern({
    id: "fp-04",
    family: "fp",
    number: 4,
    name: "Información no intrusiva",
    description:
      "Evita utilizar desencadenantes o interrupciones para impulsar un comportamiento que el usuario no inició por voluntad propia.",
    layers: [
      [6, "Capa 06 — Posición y espaciado", "Mantiene las zonas de lectura limpias y despejadas de elementos promocionales invasivos."],
      [8, "Capa 08 — Secuencia y flujo", "Respeta el ritmo de navegación de la persona sin interrumpir su recorrido con solicitudes no pedidas."],
      [9, "Capa 09 — Movimiento y temporalidad", "Elimina ventanas emergentes automáticas, banners parpadeantes o alertas que cortan la atención."],
    ],
    relatedIds: ["dp-12", "dp-18"],
  }),
  makePattern({
    id: "fp-05",
    family: "fp",
    number: 5,
    name: "Lenguaje sencillo y empoderador",
    description:
      "Utiliza un lenguaje claro para que los usuarios encuentren, comprendan y vean rápidamente el impacto de sus elecciones.",
    layers: [
      [1, "Capa 01 — Contenido", "Traduce reglas o permisos complejos a consecuencias concretas que cualquier persona pueda entender al primer vistazo."],
      [2, "Capa 02 — Microtexto", "Redacta botones, etiquetas y explicaciones en lenguaje cotidiano, evitando jerga técnica o dobles negaciones."],
      [3, "Capa 03 — Jerarquía", "Destaca las palabras clave que permiten escanear y decidir con seguridad."],
    ],
    relatedIds: ["dp-03", "dp-10"],
  }),
  makePattern({
    id: "fp-06",
    family: "fp",
    number: 6,
    name: "Ruta sin fisuras",
    description:
      "El diseño responde a las necesidades del usuario en lugar de crear procesos complejos que obstaculicen sus objetivos (como cancelar o configurar opciones).",
    layers: [
      [2, "Capa 02 — Microtexto", "Usa nombres de menú e instrucciones precisas para que la persona nunca se pierda buscando una opción."],
      [5, "Capa 05 — Forma", "Conserva controles reconocibles y accesibles en todo el recorrido sin esconder rutas de salida."],
      [8, "Capa 08 — Secuencia y flujo", "Mantiene una cantidad de pasos equilibrada y directa tanto para entrar o suscribirse como para salir o dar de baja un servicio."],
    ],
    relatedIds: ["dp-06", "dp-13"],
  }),
  makePattern({
    id: "fp-07",
    family: "fp",
    number: 7,
    name: "Valor predeterminado neutral o de protección",
    description:
      "La configuración predeterminada es neutral o protectora, en lugar de ir en contra de los intereses del usuario.",
    layers: [
      [1, "Capa 01 — Contenido", "Separa claramente las funciones esenciales de cualquier extra opcional."],
      [7, "Capa 07 — Estado inicial", "Las casillas opcionales (seguros, newsletters, rastreo) parten desmarcadas o en el ajuste que mejor protege la privacidad y el bolsillo."],
      [10, "Capa 10 — Retroalimentación", "Solo activa cargos o permisos cuando la persona realiza una acción explícita para permitirlos."],
    ],
    relatedIds: ["dp-14"],
  }),

  /* ===================== 14 CALM PATTERNS (pág. 9) ===================== */
  makePattern({
    id: "cp-01",
    family: "calm",
    number: 1,
    name: "Calma por contraste",
    description:
      "Tipografía accesible y tranquila lograda mediante contraste, espaciado y combinación cuidadosa de fuentes, evitando textos diminutos o delgados que dificultan la lectura y generan estrés sutil.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Pocos tamaños tipográficos con saltos claros (ej. 18 → 24 → 36) y texto principal entre 16–18 px con grosor regular o medio."],
      [4, "Capa 04 — Color y contraste", "Contraste legible y consistente sin recurrir a grises pálidos ni combinaciones estridentes."],
      [6, "Capa 06 — Posición y espaciado", "Interlineado generoso (1.5–1.7) que elimina la sensación de texto aglomerado."],
    ],
    relatedIds: ["dp-11"],
  }),
  makePattern({
    id: "cp-02",
    family: "calm",
    number: 2,
    name: "Configuración predeterminada de bajo riesgo",
    description:
      "Diseña valores iniciales y microtextos para que el usuario se sienta seguro al continuar, sabiendo que puede ajustar sus decisiones más adelante sin miedo a consecuencias irreversibles.",
    layers: [
      [2, "Capa 02 — Microtexto", "Incluye frases tranquilizadoras como \"Puedes cambiar esto más tarde\" para reducir la indecisión."],
      [7, "Capa 07 — Estado inicial", "Prefiere acciones reversibles (\"Guardar borrador\" antes de \"Enviar\") y evita marcar casillas de consentimiento por defecto."],
      [8, "Capa 08 — Secuencia y flujo", "Permite elegir opciones de menor compromiso (ej. facturación mensual en vez de anual) desde el inicio."],
    ],
    relatedIds: ["dp-14"],
  }),
  makePattern({
    id: "cp-03",
    family: "calm",
    number: 3,
    name: "Consistencia ambiental",
    description:
      "Diseños familiares, espaciado uniforme y navegación estable que reducen el esfuerzo mental para reorientarse entre pantallas, transmitiendo precisión y confianza.",
    layers: [
      [5, "Capa 05 — Forma", "Conserva los mismos estilos de botones, tarjetas y menús en todo el sistema."],
      [6, "Capa 06 — Posición y espaciado", "Mantiene márgenes, retículas y ubicaciones constantes entre distintas vistas del sitio."],
      [9, "Capa 09 — Movimiento y temporalidad", "Usa transiciones sutiles en lugar de animaciones bruscas o innecesarias."],
    ],
    relatedIds: ["dp-11"],
  }),
  makePattern({
    id: "cp-04",
    family: "calm",
    number: 4,
    name: "Contenido cadencioso",
    description:
      "Sistema de ritmo bien planificado para bloques de contenido (cortos, medianos y largos) que evita muros de texto o carruseles molestos, reduciendo la tensión cognitiva.",
    layers: [
      [1, "Capa 01 — Contenido", "Ordena la información en una secuencia progresiva fácil de escanear y digerir."],
      [3, "Capa 03 — Jerarquía", "Combina títulos breves e introducciones cortas antes de profundizar en secciones más extensas."],
      [6, "Capa 06 — Posición y espaciado", "Alterna densidad visual e inserta elementos para respirar (citas, listas, pausas) con líneas de 55–75 caracteres en escritorio."],
    ],
    relatedIds: ["dp-07"],
  }),
  makePattern({
    id: "cp-05",
    family: "calm",
    number: 5,
    name: "Divulgación progresiva",
    description:
      "En lugar de mostrar todas las opciones y datos a la vez, revela la complejidad solo cuando el usuario la necesita, reduciendo la carga cognitiva inicial.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Prioriza únicamente lo indispensable en la primera pantalla."],
      [6, "Capa 06 — Posición y espaciado", "Agrupa detalles avanzados en secciones desplegables para mantener limpia la vista principal."],
      [8, "Capa 08 — Secuencia y flujo", "Divide tareas complejas en pasos esenciales primero y deja extras opcionales para después (o bajo demanda)."],
    ],
  }),
  makePattern({
    id: "cp-06",
    family: "calm",
    number: 6,
    name: "Interacciones permisivas",
    description:
      "Incluye funciones de deshacer, edición flexible y valores no destructivos. Saber que es posible corregir un error sin consecuencias negativas aumenta la confianza y calma del usuario.",
    layers: [
      [7, "Capa 07 — Estado inicial", "Protege los datos ingresados mediante configuraciones no destructivas."],
      [8, "Capa 08 — Secuencia y flujo", "Permite retroceder y modificar pasos anteriores sin perder la información ya cargada."],
      [10, "Capa 10 — Retroalimentación", "Ofrece mensajes tranquilizadores (\"Nada es definitivo hasta que lo confirmes\") y opciones rápidas para deshacer."],
    ],
  }),
  makePattern({
    id: "cp-07",
    family: "calm",
    number: 7,
    name: "Movimiento veraz",
    description:
      "Movimiento que comunica causa y efecto (cambios de estado, jerarquía, progreso) sin florituras que distraigan, logrando claridad inmediata (\"Hice clic aquí y aquello cambió\").",
    layers: [
      [4, "Capa 04 — Color y contraste", "Respeta preferencias de movimiento reducido para que la comprensión nunca dependa de la animación."],
      [9, "Capa 09 — Movimiento y temporalidad", "Duraciones cortas (150–250 ms), animando solo una propiedad a la vez (posición, opacidad o escala)."],
      [10, "Capa 10 — Retroalimentación", "El movimiento confirma la acción del usuario en lugar de decorar la pantalla."],
    ],
    relatedIds: ["dp-18"],
  }),
  makePattern({
    id: "cp-08",
    family: "calm",
    number: 8,
    name: "Navegación silenciosa",
    description:
      "Navegación siempre accesible pero nunca visualmente dominante, logrando que el menú acompañe sin competir con el contenido principal.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Limita los elementos de nivel superior (5–7 ítems) y traslada el resto a un menú secundario o al pie de página."],
      [4, "Capa 04 — Color y contraste", "Contraste legible pero sobrio, evitando tonos estridentes que parezcan publicidad."],
      [5, "Capa 05 — Forma", "Áreas de clic consistentes (44 px mínimo en móvil) sin convertir cada enlace en un botón gigante."],
    ],
  }),
  makePattern({
    id: "cp-09",
    family: "calm",
    number: 9,
    name: "Presupuesto de ruido",
    description:
      "Sistema de restricciones prácticas donde cada página tiene un límite fijo para elementos que llaman la atención (insignias, banners, animaciones, llamadas a la acción).",
    layers: [
      [4, "Capa 04 — Color y contraste", "Limita la paleta a un máximo de 2 colores de acento para priorizar lo verdaderamente importante."],
      [6, "Capa 06 — Posición y espaciado", "Controla la cantidad de elementos destacados por vista para que nada sature la pantalla."],
      [9, "Capa 09 — Movimiento y temporalidad", "Permite como máximo un elemento animado por vista, evitando estímulos simultáneos."],
    ],
    relatedIds: ["dp-09", "dp-12"],
  }),
  makePattern({
    id: "cp-10",
    family: "calm",
    number: 10,
    name: "Retroalimentación predecible",
    description:
      "Garantiza que cada interacción (toques, arrastres, clics) produzca una respuesta consistente, inmediata y legible para no dejar nunca al usuario con dudas.",
    layers: [
      [5, "Capa 05 — Forma", "Cambia claramente el estado del botón o control al interactuar con él (hover, active, focus)."],
      [9, "Capa 09 — Movimiento y temporalidad", "Evita retrasos que generen incertidumbre o hagan repetir clics innecesarios."],
      [10, "Capa 10 — Retroalimentación", "Confirma visual o hápticamente al instante que el sistema aceptó la acción."],
    ],
  }),
  makePattern({
    id: "cp-11",
    family: "calm",
    number: 11,
    name: "Sistema de retroalimentación de dos niveles",
    description:
      "Cada acción crítica responde en dos pasos: una actualización de estado objetiva y una explicación tranquilizadora sobre qué sucederá a continuación.",
    layers: [
      [2, "Capa 02 — Microtexto", "Redacta con claridad y cercanía para eliminar la incertidumbre tras enviar un formulario o pedido."],
      [8, "Capa 08 — Secuencia y flujo", "Ofrece un siguiente paso seguro (ej. \"Volver al panel\"), evitando ventas agresivas posteriores."],
      [10, "Capa 10 — Retroalimentación", "Entrega primero el estado (\"Mensaje enviado\") y luego la garantía (\"Te responderemos en 1 día hábil\")."],
    ],
  }),
  makePattern({
    id: "cp-12",
    family: "calm",
    number: 12,
    name: "Tono de voz",
    description:
      "Mensajes del sistema redactados en lenguaje claro, amable y orientativo que reducen la fricción y evitan jerga técnica o tono de reproche.",
    layers: [
      [1, "Capa 01 — Contenido", "Entrega la información exacta que el usuario necesita para resolver el problema sin frustración."],
      [2, "Capa 02 — Microtexto", "Reemplaza errores crípticos (como \"Error 409\") por explicaciones humanas que indican qué ocurrió y cómo seguir."],
      [10, "Capa 10 — Retroalimentación", "Mantiene un trato respetuoso incluso cuando algo falla en el sistema."],
    ],
    relatedIds: ["dp-03"],
  }),
  makePattern({
    id: "cp-13",
    family: "calm",
    number: 13,
    name: "Un primer paso a seguir",
    description:
      "Diseño donde el usuario identifica claramente una única acción principal por cada estado de pantalla, evitando que varios botones compitan entre sí.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Da mayor tamaño, contraste y espacio en blanco a la acción principal, reduciendo las secundarias a enlaces o botones discretos."],
      [6, "Capa 06 — Posición y espaciado", "Aísla visualmente el llamado a la acción clave para guiar la mirada con naturalidad."],
      [8, "Capa 08 — Secuencia y flujo", "Muestra la siguiente opción solo cuando se ha completado la acción principal."],
    ],
  }),
  makePattern({
    id: "cp-14",
    family: "calm",
    number: 14,
    name: "Zonificación de la temperatura del color",
    description:
      "Uso intencional de temperaturas de color cálidas y frías por zonas de la interfaz, reservando la saturación alta solo para acciones primarias o estados clave.",
    layers: [
      [3, "Capa 03 — Jerarquía", "Asigna colores fríos a navegación y estructura, y tonos cálidos a mensajes o confirmaciones humanas."],
      [4, "Capa 04 — Color y contraste", "Utiliza tonos neutros para la estructura y limita los colores saturados a 2–3 en toda la vista visible."],
      [6, "Capa 06 — Posición y espaciado", "Agrupa las zonas cromáticas de forma coherente para estabilizar la lectura."],
    ],
  }),

  /* ===================== 10 CONSENTFUL PATTERNS (pág. 10) ===================== */
  makePattern({
    id: "csp-01",
    family: "consentful",
    number: 1,
    name: "Consentimiento justo a tiempo",
    description:
      "Pide permiso para acceder a un dato únicamente en el momento exacto en que el usuario intenta usar la función que lo necesita, evitando pedir todo de golpe al abrir la app.",
    layers: [
      [2, "Capa 02 — Microtexto", "Explica brevemente para qué se necesita ese permiso en ese instante preciso."],
      [7, "Capa 07 — Estado inicial", "Parte desactivado hasta que la persona decide autorizarlo en ese contexto."],
      [8, "Capa 08 — Secuencia y flujo", "El aviso aparece contextualizado dentro de la tarea real, no como un bloqueo inicial."],
    ],
    relatedIds: ["dp-01"],
  }),
  makePattern({
    id: "csp-02",
    family: "consentful",
    number: 2,
    name: "Configurar permisos por adelantado",
    description:
      "Permite elegir qué datos compartir antes de empezar a usar un servicio. Requiere cuidado, ya que la persona aún no sabe si confía en la plataforma.",
    layers: [
      [1, "Capa 01 — Contenido", "Detalla con transparencia qué implica cada permiso antes de aceptarlo."],
      [7, "Capa 07 — Estado inicial", "Presenta controles claros para definir preferencias desde el inicio sin preseleccionar opciones invasivas."],
      [8, "Capa 08 — Secuencia y flujo", "Permite modificar o revocar esos permisos más adelante desde ajustes accesibles."],
    ],
  }),
  makePattern({
    id: "csp-03",
    family: "consentful",
    number: 3,
    name: "Compartir lo mínimo",
    description:
      "Diseña la interfaz para pedir y transferir únicamente los datos estrictamente necesarios para cumplir una tarea, ocultando o bloqueando el resto.",
    layers: [
      [1, "Capa 01 — Contenido", "Elimina campos obligatorios innecesarios y solicita solo lo esencial para completar la acción."],
      [2, "Capa 02 — Microtexto", "Aclara qué información es obligatoria y cuál es completamente opcional."],
      [7, "Capa 07 — Estado inicial", "Cualquier dato adicional o perfilado permanece desactivado por defecto."],
    ],
  }),
  makePattern({
    id: "csp-04",
    family: "consentful",
    number: 4,
    name: "Acceso de un solo uso",
    description:
      "Otorga permiso para leer o usar un dato una única vez (por ejemplo, compartir ubicación solo durante un viaje o pedido) revocándolo automáticamente después.",
    layers: [
      [7, "Capa 07 — Estado inicial", "No deja permisos abiertos de manera permanente si la función solo lo requiere una vez."],
      [9, "Capa 09 — Movimiento y temporalidad", "Limita la vigencia del permiso únicamente a la duración de la tarea específica."],
      [10, "Capa 10 — Retroalimentación", "Avisa cuando el acceso temporal se activó y confirma cuando ha finalizado y se revocó."],
    ],
  }),
  makePattern({
    id: "csp-05",
    family: "consentful",
    number: 5,
    name: "Enmascaramiento de datos personales",
    description:
      "Oculta parcialmente información sensible en la pantalla o ante terceros (como mostrar solo los últimos cuatro dígitos de una tarjeta o usar correos temporales).",
    layers: [
      [1, "Capa 01 — Contenido", "Sustituye datos completos por versiones protegidas (•••• 4821) en vistas públicas o resúmenes."],
      [4, "Capa 04 — Color y contraste", "Mantiene legible la parte útil para reconocer la cuenta sin exponer el dato íntegro."],
      [5, "Capa 05 — Forma", "Incluye un control explícito (como ícono de ojo) si el usuario necesita revelar temporalmente su propia información."],
    ],
  }),
  makePattern({
    id: "csp-06",
    family: "consentful",
    number: 6,
    name: "Presencia de IA",
    description:
      "Indica de forma clara y visible cuándo un sistema de inteligencia artificial está generando contenido o tomando decisiones en la interfaz, evitando que el usuario crea que interactúa con un humano.",
    layers: [
      [1, "Capa 01 — Contenido", "Aclara el alcance de la automatización dentro del servicio."],
      [2, "Capa 02 — Microtexto", "Informa con honestidad (\"Respuesta generada por IA\") desde el primer contacto."],
      [5, "Capa 05 — Forma", "Usa una insignia o etiqueta visual diferenciada para identificar respuestas o elementos generados por IA."],
    ],
  }),
  makePattern({
    id: "csp-07",
    family: "consentful",
    number: 7,
    name: "Mostrar capacidades y limitaciones",
    description:
      "Explica de forma honesta qué puede hacer el sistema y dónde puede fallar antes de que el usuario confíe en sus resultados.",
    layers: [
      [1, "Capa 01 — Contenido", "Detalla tanto los aciertos esperables como los márgenes de error o límites reales de la herramienta."],
      [2, "Capa 02 — Microtexto", "Emplea advertencias claras y directas en vez de promesas absolutas."],
      [6, "Capa 06 — Posición y espaciado", "Coloca estas limitaciones visibles en el punto de uso, no escondidas en términos y condiciones."],
    ],
  }),
  makePattern({
    id: "csp-08",
    family: "consentful",
    number: 8,
    name: "Aviso de acción próxima",
    description:
      "Notifica al usuario antes de que el sistema ejecute un cambio automático o comparta información en segundo plano, dando margen real para cancelar.",
    layers: [
      [8, "Capa 08 — Secuencia y flujo", "Incluye un acceso directo para pausar, modificar o cancelar la acción próxima."],
      [9, "Capa 09 — Movimiento y temporalidad", "Da una ventana de tiempo suficiente para revisar la acción antes de que sea irreversible."],
      [10, "Capa 10 — Retroalimentación", "Entrega una alerta previa y clara indicando qué sucederá y en qué momento exacto."],
    ],
    relatedIds: ["dp-08", "dp-17"],
  }),
  makePattern({
    id: "csp-09",
    family: "consentful",
    number: 9,
    name: "Marcas de agua",
    description:
      "Etiqueta archivos o contenidos generados o modificados digitalmente para dejar rastro verificable de su origen.",
    layers: [
      [1, "Capa 01 — Contenido", "Conserva información sobre la autoría, fuente o herramienta que produjo el archivo."],
      [4, "Capa 04 — Color y contraste", "La marca se integra de forma legible para cumplir su función informativa sin engañar al espectador."],
      [5, "Capa 05 — Forma", "Incorpora una señal visual o metadato identificable en el contenido generado."],
    ],
    relatedIds: ["dp-02"],
  }),
  makePattern({
    id: "csp-10",
    family: "consentful",
    number: 10,
    name: "Verificación de actividad inusual",
    description:
      "Alerta al usuario y pide confirmación extra cuando detecta un comportamiento fuera de lo común en su cuenta o en el uso de sus datos.",
    layers: [
      [2, "Capa 02 — Microtexto", "Redacta las opciones de forma clara (\"Sí, fui yo\" / \"No, proteger mi cuenta\") para actuar rápido y sin pánico."],
      [8, "Capa 08 — Secuencia y flujo", "Inserta un paso breve de seguridad para confirmar si fue la persona o bloquear el acceso al instante."],
      [10, "Capa 10 — Retroalimentación", "Explica qué actividad específica disparó la alerta (ej. inicio de sesión desde un nuevo dispositivo)."],
    ],
  }),
];

/* --------------------------------------------------------------------------
   8. COMPARISONS_DATA — Matriz exacta lado a lado (prototipo, pág. 5)
      Cada uno de los 18 Dark Patterns vs sus contrapartes en Bright / Fair /
      Calm / Consentful.
   -------------------------------------------------------------------------- */
const COMPARISONS_DATA = [
  {
    dpId: "dp-01",
    dpTitle: "1. Acción forzada",
    dpDescription:
      "La interfaz ofrece algo que el usuario desea, pero exige algo a cambio (como agrupar permisos o consentimientos en una sola acción), a veces usando sigilo, lenguaje ambiguo o interferencia visual para que parezca obligatorio o deseable.",
    back: "Busca que el usuario acepte condiciones o ceda datos que no quería entregar, al provocar descuido, confusión o la sensación de que no tiene alternativa.",
    front: [
      "1. Contenido: Agrupa o condiciona información y permisos en un mismo bloque.",
      "8. Secuencia y flujo: Une la acción deseada con el requisito impuesto sin permitir elegir por separado.",
      "7. Estado inicial: Deja activadas o exigidas condiciones conjuntas por defecto.",
    ],
    contrapartes: {
      bp: {
        name: "Consentimiento simple",
        targetId: "bp-05",
        back: "Propone pedir un consentimiento claro e inequívoco antes de recopilar, usar o compartir datos, para que la persona decida de forma informada y sin trampas.",
        front: "1. Contenido y 2. Microtexto. Cumple si: explica en lenguaje claro para qué se usarán los datos y ofrece opciones visibles y sencillas para aceptar o rechazar.",
      },
      fp: {
        name: "Acción libre",
        targetId: "fp-01",
        back: "Propone ayudar a comprender el impacto de gastar o compartir datos personales, para que la elección sea libre y consciente.",
        front: "1. Contenido, 5. Forma y 8. Secuencia y flujo. Cumple si: el usuario puede aceptar o rechazar sin quedar atrapado ni obligado a ceder más de lo necesario.",
      },
      calm: null,
      consentful: {
        name: "Consentimiento justo a tiempo",
        targetId: "csp-01",
        back: "Propone pedir permisos solo cuando la función los requiere o solicitar únicamente los datos indispensables, para proteger la privacidad y la autonomía de la persona.",
        front: "8. Secuencia y flujo y 7. Estado inicial. Cumple si: no pide permisos de golpe al inicio y solo solicita o transmite lo mínimo necesario para la tarea.",
      },
    },
  },
  {
    dpId: "dp-02",
    dpTitle: "2. Anuncios disfrazados",
    dpDescription:
      "La interfaz difumina deliberadamente la diferencia entre contenido real y publicidad, diseñando anuncios para que parezcan elementos nativos, artículos o resultados comunes y así captar clics engañosos.",
    back: "Busca que el usuario haga clic en publicidad o contenido patrocinado aumentando impresiones y ventas para el sitio o anunciante, al provocar confusión y lectura rápida.",
    front: [
      "5. Forma: Imita tarjetas, botones o módulos propios del contenido o la interfaz.",
      "4. Color y contraste: Evita diferenciar con claridad el bloque publicitario del resto del listado.",
      "3. Jerarquía: Mezcla el anuncio dentro del flujo principal sin distinción visual clara.",
    ],
    contrapartes: {
      bp: {
        name: "Recomendador transparente",
        targetId: "bp-13",
        back: "Propone explicar la lógica o los criterios detrás de las sugerencias o elementos destacados, para que el usuario entienda por qué ve algo y no confunda recomendación con publicidad encubierta.",
        front: "1. Contenido y 2. Microtexto. Cumple si: indica con claridad qué es patrocinado o recomendado y bajo qué criterio aparece.",
      },
      fp: null,
      calm: null,
      consentful: {
        name: "Marcas de agua y atribución visual",
        targetId: "csp-09",
        back: "Propone dejar rastro visible del origen o generación del contenido y señalar cuándo interviene un sistema automatizado/IA, para evitar engaños sobre la naturaleza de lo que se ve.",
        front: "1. Contenido, 2. Microtexto y 4. Color y contraste. Cumple si: la atribución, marca o aviso de origen es visible, legible y no se oculta en lectura rápida.",
      },
    },
  },
  {
    dpId: "dp-03",
    dpTitle: "3. Confirmshaming",
    dpDescription:
      "La interfaz provoca emociones incómodas —como culpa, vergüenza o burla— en el microtexto de rechazo o baja para presionar al usuario a aceptar o quedarse.",
    back: "Busca que el usuario ceda o no cancele por comodidad emocional o presión social, al provocar culpa, vergüenza o inseguridad.",
    front: [
      "2. Microtexto: Redacta el rechazo en tono culpabilizador, irónico o humillante.",
      "3. Jerarquía: Da mayor peso visual a la opción favorable al negocio que a la salida.",
      "5. Forma: Presenta la negativa como un enlace pequeño o texto burlesco frente a un botón destacado.",
    ],
    contrapartes: {
      bp: null,
      fp: {
        name: "Lenguaje sencillo y empoderador",
        targetId: "fp-05",
        back: "Propone usar un lenguaje claro y respetuoso que muestre el impacto real de elegir, para que la decisión sea justa y sin juicio.",
        front: "2. Microtexto y 5. Forma. Cumple si: el rechazo o la baja se expresan de forma neutra, directa y sin reproches ni burlas.",
      },
      calm: {
        name: "Tono de voz",
        targetId: "cp-12",
        back: "Propone comunicar con un lenguaje claro, amable y sin jerga ni reproches, para reducir la fricción y la ansiedad al decidir.",
        front: "Capas: 2. Microtexto y 4. Color y contraste. Cumple si: el mensaje informa con calma qué ocurre al aceptar o rechazar, sin culpas ni dramatismo.",
      },
      consentful: null,
    },
  },
  {
    dpId: "dp-04",
    dpTitle: "4. Confusión monetaria",
    dpDescription:
      "La interfaz convierte el dinero real en una moneda intermedia arbitraria (puntos, gemas, fichas o créditos) para dificultar el cálculo del costo real de lo que se compra.",
    back: "Busca que el usuario gaste más o con menor cautela que con dinero real, al desconectarlo del valor monetario efectivo mediante un cálculo indirecto.",
    front: [
      "1. Contenido: Muestra precios en moneda virtual o paquetes sin equivalencia directa y clara en moneda real.",
      "2. Microtexto: Usa nombres de moneda o conversiones poco evidentes.",
      "8. Secuencia y flujo: Separa la compra de la moneda virtual del canje por el producto o función.",
    ],
    contrapartes: {
      bp: {
        name: "Consentimiento simple",
        targetId: "bp-05",
        back: "Propone mostrar un desglose claro y honesto del costo o impacto real, para que la persona decida con información transparente y sin engaños.",
        front: "1. Contenido y 3. Jerarquía. Cumple si: el valor real y el desglose son visibles y comprensibles antes de confirmar el gasto.",
      },
      fp: {
        name: "Acción libre",
        targetId: "fp-01",
        back: "Propone entregar información suficiente y clara sobre el impacto del gasto, para que el usuario entienda lo que paga sin caer en divulgación selectiva.",
        front: "1. Contenido y 2. Microtexto. Cumple si: no oculta el costo real detrás de conversiones confusas y permite evaluar el gasto fácilmente.",
      },
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-05",
    dpTitle: "5. Costes ocultos",
    dpDescription:
      "La interfaz omite o disimula tarifas, cargos adicionales, impuestos o envíos hasta etapas avanzadas del proceso de compra o registro, cuando el usuario ya invirtió tiempo y esfuerzo.",
    back: "Busca que el usuario complete la compra o el registro a pesar del recargo, al aprovechar el compromiso previo y la pereza de volver atrás.",
    front: [
      "1. Contenido: Retiene o esconde cargos adicionales hasta el final del flujo.",
      "8. Secuencia y flujo: Revela el costo total tardíamente tras varios pasos previos.",
      "4. Color y contraste / 3. Jerarquía: Atenúa o separa visualmente los recargos frente al precio inicial.",
    ],
    contrapartes: {
      bp: {
        name: "Transparencia de costos",
        targetId: "bp-03",
        back: "Propone mostrar el desglose detallado y honesto de los costos asociados, para respetar la confianza del usuario y evitar sorpresas al pagar.",
        front: "1. Contenido, 3. Jerarquía y 8. Secuencia y flujo. Cumple si: los costos adicionales y el total se informan con claridad desde el inicio, sin trampas al final.",
      },
      fp: {
        name: "Información adecuada",
        targetId: "fp-03",
        back: "Propone entregar información suficiente y oportuna para los objetivos del usuario, para evitar decisiones inducidas por información incompleta.",
        front: "1. Contenido y 2. Microtexto. Cumple si: el usuario ve las condiciones y costos completos antes de comprometer su tiempo o pago.",
      },
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-06",
    dpTitle: "6. Difícil de cancelar",
    dpDescription:
      "La interfaz hace que suscribirse o contratar sea rápido y directo, pero vuelve lento, oculto o complejo cancelar o darse de baja (como exigir llamadas o múltiples pasos escondidos).",
    back: "Busca retener pagos recurrentes o cuentas activas por más tiempo, al provocar frustración, cansancio o abandono del intento de cancelar.",
    front: [
      "8. Secuencia y flujo: Multiplica pantallas, desvíos o pasos para completar la baja.",
      "6. Posición y espaciado: Esconde la opción de cancelar en menús profundos o apartados poco visibles.",
      "1. Contenido: Omite instrucciones claras de cancelación frente a la facilidad de alta.",
    ],
    contrapartes: {
      bp: {
        name: "Escotilla de escape",
        targetId: "bp-02",
        back: "Propone facilitar una salida o cancelación clara, visible y accesible, para que la persona pueda abandonar una situación o suscripción sin quedar atrapada.",
        front: "8. Secuencia y flujo, 6. Posición y espaciado y 2. Microtexto. Cumple si: cancelar o salir es fácil de encontrar, directo y sin trabas innecesarias.",
      },
      fp: {
        name: "Ruta sin fisuras",
        targetId: "fp-06",
        back: "Propone diseñar el recorrido para responder a las necesidades del usuario y no para obstaculizar sus objetivos, para permitir completar acciones sin fricción artificial.",
        front: "8. Secuencia y flujo y 10. Retroalimentación. Cumple si: el camino para cancelar es claro, predecible y confirma la baja sin rodeos.",
      },
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-07",
    dpTitle: "7. Diseño adictivo",
    dpDescription:
      "La interfaz y el sistema combinan mecánicas como recompensas variables, desplazamiento infinito, reproducción automática, rachas o alertas constantes para impulsar el uso compulsivo.",
    back: "Busca maximizar el tiempo y la repetición de uso a costa del bienestar del usuario, al activar recompensas impredecibles, hábito automático o miedo a perder rachas.",
    front: [
      "8. Secuencia y flujo: Encadena contenidos automáticamente o carga infinitamente sin cortes naturales.",
      "9. Movimiento y temporalidad: Usa animaciones, contadores o avisos que empujan a seguir o volver.",
      "10. Retroalimentación: Premia cada interacción con señales de refuerzo o validación constante.",
    ],
    contrapartes: {
      bp: {
        name: "Alternativa saludable",
        targetId: "bp-08",
        back: "Propone ofrecer alternativas valiosas, frenar el impulso automático o poner límites claros de uso, para cuidar el bienestar y la autonomía del usuario.",
        front: "8. Secuencia y flujo, 9. Movimiento y temporalidad y 10. Retroalimentación. Cumple si: ofrece pausas, límites o alternativas claras sin forzar el consumo continuo.",
      },
      fp: null,
      calm: {
        name: "Contenido cadencioso",
        targetId: "cp-04",
        back: "Propone organizar bloques con ritmo predecible y limitar los estímulos que compiten por la atención, para reducir la fatiga y devolver el control del tiempo.",
        front: "6. Posición y espaciado, 8. Secuencia y flujo y 4. Color y contraste. Cumple si: la página tiene pausas de lectura, respiro visual y un tope claro de elementos que llaman la atención.",
      },
      consentful: null,
    },
  },
  {
    dpId: "dp-08",
    dpTitle: "8. Escabullirse",
    dpDescription:
      "La interfaz oculta, disimula o camufla información clave —como costos extra, ítems añadidos o consecuencias de una acción— para que el usuario no lo note al avanzar.",
    back: "Busca que el usuario acepte algo no deseado sin darse cuenta, al provocar distracción, lectura superficial o confianza en el flujo.",
    front: [
      "1. Contenido: Disimula datos o consecuencias importantes dentro de bloques densos o secundarios.",
      "4. Color y contraste: Usa bajo contraste o tonos discretos para restar visibilidad al dato.",
      "7. Estado inicial: Incorpora elementos o condiciones sin que el usuario los haya pedido explícitamente.",
    ],
    contrapartes: {
      bp: null,
      fp: {
        name: "Información adecuada",
        targetId: "fp-03",
        back: "Propone entregar información suficiente y visible para respaldar las decisiones del usuario, para evitar engaños por divulgación selectiva.",
        front: "1. Contenido y 3. Jerarquía. Cumple si: las condiciones y consecuencias relevantes se muestran con claridad antes de confirmar.",
      },
      calm: null,
      consentful: {
        name: "Aviso de acción próxima",
        targetId: "csp-08",
        back: "Propone avisar antes de ejecutar un cambio automático o compartir información en segundo plano, para dar margen de revisar o cancelar a tiempo.",
        front: "10. Retroalimentación y 2. Microtexto. Cumple si: notifica de forma clara y previa qué ocurrirá y permite detenerlo si el usuario no lo desea.",
      },
    },
  },
  {
    dpId: "dp-09",
    dpTitle: "9. Escasez falsa",
    dpDescription:
      "La interfaz muestra mensajes engañosos sobre supuesta baja disponibilidad de stock, cupos o demanda alta para apurar la decisión del usuario.",
    back: "Busca provocar una compra o acción rápida sin evaluar bien las opciones, al activar el miedo a perder una oportunidad o el sesgo de escasez.",
    front: [
      "2. Microtexto: Usa frases alarmistas o de escasez (\"últimas unidades\", \"todos lo están viendo\").",
      "4. Color y contraste: Destaca el aviso con colores de alerta o énfasis para captar la mirada.",
      "3. Jerarquía: Ubica el mensaje de escasez junto al botón principal de compra o acción.",
    ],
    contrapartes: {
      bp: null,
      fp: {
        name: "Información adecuada",
        targetId: "fp-03",
        back: "Propone mostrar información veraz y suficiente para los objetivos del usuario, para evitar decisiones apresuradas basadas en señales engañosas.",
        front: "1. Contenido y 2. Microtexto. Cumple si: cualquier dato de disponibilidad es real, claro y no busca fabricar engaño.",
      },
      calm: {
        name: "Presupuesto de ruido",
        targetId: "cp-09",
        back: "Propone limitar los elementos que compiten por llamar la atención y priorizar lo esencial, para reducir la presión visual y dejar pensar con calma.",
        front: "4. Color y contraste, 3. Jerarquía y 6. Posición y espaciado. Cumple si: elimina insignias o alertas artificiales que saturan y apuran al usuario.",
      },
      consentful: null,
    },
  },
  {
    dpId: "dp-10",
    dpTitle: "10. Frase engañosa",
    dpDescription:
      "La interfaz usa redacción ambigua, técnica, enrevesada o dobles negaciones que confunden en una lectura rápida y hacen parecer que una opción significa lo contrario.",
    back: "Busca que el usuario elija sin comprender el sentido real de la frase, al provocar confusión, apuro o cansancio lector.",
    front: [
      "2. Microtexto: Emplea giros ambiguos, negaciones dobles o términos confusos en etiquetas y avisos.",
      "1. Contenido: Oculta el efecto real de la opción detrás de una formulación poco directa.",
      "3. Jerarquía: Presenta el texto enredado en un punto clave de decisión.",
    ],
    contrapartes: {
      bp: {
        name: "Simplifícalo",
        targetId: "bp-06",
        back: "Propone ofrecer explicaciones claras, visuales y comprensibles sobre cómo opera el sistema o la decisión, para que el usuario comprenda con facilidad.",
        front: "2. Microtexto, 1. Contenido y 3. Jerarquía. Cumple si: traduce lo complejo a términos simples y verificables en pantalla.",
      },
      fp: {
        name: "Lenguaje sencillo y empoderador",
        targetId: "fp-05",
        back: "Propone usar un lenguaje directo y claro que muestre el impacto de cada elección, para que la persona entienda sin esfuerzo qué está decidiendo.",
        front: "2. Microtexto y 1. Contenido. Cumple si: las etiquetas y avisos dicen exactamente qué pasa al elegir cada opción, sin rodeos ni dobles negaciones.",
      },
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-11",
    dpTitle: "11. Interferencia visual",
    dpDescription:
      "La interfaz altera la presentación visual —con texto diminuto, bajo contraste, diseño caótico o ubicaciones inesperadas— para ocultar, disimular o entorpecer opciones relevantes.",
    back: "Busca que el usuario no vea o no alcance una opción alternativa o condición importante, al provocar fatiga visual, desorientación o error.",
    front: [
      "4. Color y contraste: Reduce contraste o satura elementos para esconder o forzar la vista.",
      "3. Jerarquía: Rompe el orden lógico de lectura o da peso asimétrico a las opciones.",
      "6. Posición y espaciado: Ubica controles en lugares inesperados o aprieta elementos sin aire visual.",
      "5. Forma: Disfraza acciones o controles para que parezcan otra cosa o no interactivos.",
    ],
    contrapartes: {
      bp: null,
      fp: null,
      calm: {
        name: "Calma por contraste",
        targetId: "cp-01",
        back: "Propone lograr legibilidad tranquila mediante buen contraste, espaciado constante, distribución familiar y navegación clara, para reducir el esfuerzo mental y la tensión.",
        front: "4. Color y contraste, 6. Posición y espaciado, 3. Jerarquía y 5. Forma. Cumple si: los textos son legibles, las opciones equivalentes se distinguen con claridad y la estructura se mantiene estable y limpia.",
      },
      consentful: null,
    },
  },
  {
    dpId: "dp-12",
    dpTitle: "12. Molestia",
    dpDescription:
      "La interfaz interrumpe o insiste repetidamente con solicitudes, ventanas o avisos para agotar la paciencia del usuario hasta que ceda.",
    back: "Busca que el usuario acepte por cansancio para que dejen de interrumpirlo, al provocar desgaste de tiempo y atención.",
    front: [
      "8. Secuencia y flujo: Repite interrupciones o reabre solicitudes en el recorrido.",
      "9. Movimiento y temporalidad: Hace aparecer avisos de forma insistente o reiterada.",
      "6. Posición y espaciado: Invade el área de lectura o tarea principal.",
    ],
    contrapartes: {
      bp: null,
      fp: {
        name: "Información no intrusiva",
        targetId: "fp-04",
        back: "Propone evitar disparadores que empujen conductas no iniciadas por el usuario, para respetar su foco y su decisión.",
        front: "8. Secuencia y flujo y 6. Posición y espaciado. Cumple si: la información está disponible sin interrumpir ni forzar respuestas repetidas.",
      },
      calm: {
        name: "Presupuesto de ruido",
        targetId: "cp-09",
        back: "Propone fijar un límite estricto de elementos que reclaman atención por pantalla, para mantener el foco y evitar la saturación.",
        front: "6. Posición y espaciado, 4. Color y contraste y 9. Movimiento y temporalidad. Cumple si: no hay acumulación de ventanas, insignias o avisos compitiendo por interrumpir.",
      },
      consentful: null,
    },
  },
  {
    dpId: "dp-13",
    dpTitle: "13. Obstrucción",
    dpDescription:
      "La interfaz crea trabas o desvíos deliberados en el camino del usuario para dificultar una acción que no favorece al negocio (como cancelar, exportar datos o cambiar ajustes).",
    back: "Busca que el usuario se rinda o desista de completar su objetivo, al provocar frustración y fatiga.",
    front: [
      "8. Secuencia y flujo: Añade rodeos, pasos innecesarios o caminos poco directos.",
      "6. Posición y espaciado: Aleja o esconde el control que el usuario necesita.",
      "5. Forma: Hace que el acceso a la acción parezca secundario o poco evidente.",
    ],
    contrapartes: {
      bp: {
        name: "Escotilla de escape",
        targetId: "bp-02",
        back: "Propone ofrecer vías claras y accesibles para salir, retroceder o cancelar, para proteger la libertad de acción del usuario.",
        front: "8. Secuencia y flujo y 6. Posición y espaciado. Cumple si: existe una salida visible y operativa en cualquier momento del flujo.",
      },
      fp: {
        name: "Ruta sin fisuras",
        targetId: "fp-06",
        back: "Propone que el diseño acompañe las necesidades del usuario en vez de poner trabas, para permitir cumplir objetivos sin obstáculos artificiales.",
        front: "8. Secuencia y flujo y 5. Forma. Cumple si: la acción es directa, lógica y sin pasos de desgaste innecesarios.",
      },
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-14",
    dpTitle: "14. Preselección",
    dpDescription:
      "La interfaz deja activadas o marcadas por defecto opciones, casillas, complementos o planes que benefician al sistema o a un cobro/envío de datos sin que el usuario los haya elegido.",
    back: "Busca que el usuario avance con la opción activada sin notarlo, al aprovechar el sesgo por defecto, la lectura rápida o la distracción.",
    front: [
      "7. Estado inicial: Muestra casillas marcadas, planes caros o permisos activos antes de interactuar.",
      "4. Color y contraste: Mantiene la marca activa con apariencia discreta o habitual.",
      "2. Microtexto: Redacta la casilla de modo que cambiarla parezca riesgoso o poco claro.",
    ],
    contrapartes: {
      bp: {
        name: "Valores predeterminados honestos",
        targetId: "bp-07",
        back: "Propone configurar opciones predeterminadas que favorezcan al usuario y no a la empresa, para que la elección inicial sea justa y transparente.",
        front: "7. Estado inicial y 2. Microtexto. Cumple si: las casillas o suscripciones adicionales parten desactivadas o a favor de la decisión consciente del usuario.",
      },
      fp: {
        name: "Valor predeterminado neutral o de protección",
        targetId: "fp-07",
        back: "Propone que la configuración inicial sea neutral o protectora de los intereses del usuario, para evitar decisiones impuestas por inercia.",
        front: "7. Estado inicial. Cumple si: el estado de partida no empuja hacia un gasto o cesión de datos no solicitada.",
      },
      calm: {
        name: "Configuración predeterminada de bajo riesgo",
        targetId: "cp-02",
        back: "Propone diseñar estados iniciales y microtextos que den seguridad y reversibilidad, para reducir la ansiedad ante el dinero, la privacidad o el compromiso.",
        front: "7. Estado inicial y 2. Microtexto. Cumple si: parte de opciones reversibles o de menor compromiso e indica con claridad que puede ajustarse después.",
      },
      consentful: null,
    },
  },
  {
    dpId: "dp-15",
    dpTitle: "15. Prevención de comparaciones",
    dpDescription:
      "La interfaz dificulta comparar precios, planes o características entre opciones, impidiendo que el usuario evalúe objetivamente cuál le conviene más.",
    back: "Busca empujar hacia una elección más rentable para el sistema o hacia una decisión apurada, al provocar dificultad de análisis y dependencia de atajos o sesgos.",
    front: [
      "3. Jerarquía: Desordena o desiguala la estructura de datos entre distintas opciones.",
      "6. Posición y espaciado: Separa atributos clave o impide verlos lado a lado.",
      "1. Contenido: Omite o cambia criterios equivalentes entre planes o productos.",
    ],
    contrapartes: {
      bp: {
        name: "Etiqueta nutricional",
        targetId: "bp-04",
        back: "Propone presentar una síntesis clara, comparable y transparente sobre lo que contiene o implica cada opción, para facilitar una elección informada.",
        front: "1. Contenido, 3. Jerarquía y 6. Posición y espaciado. Cumple si: muestra criterios equivalentes y legibles para comparar opciones de forma directa.",
      },
      fp: {
        name: "Información adecuada",
        targetId: "fp-03",
        back: "Propone entregar información suficiente y equilibrada para los objetivos del usuario, para evitar que la falta de datos lleve a elegir a ciegas.",
        front: "1. Contenido y 2. Microtexto. Cumple si: los datos esenciales de cada opción están visibles y no se ocultan selectivamente.",
      },
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-16",
    dpTitle: "16. Prueba social falsa",
    dpDescription:
      "La interfaz muestra reseñas, testimonios, valoraciones o señales de actividad falsas, exageradas o engañosas para simular popularidad y credibilidad.",
    back: "Busca convencer al usuario de comprar o interactuar sin verificar por sí mismo, al provocar confianza aparente mediante prueba social.",
    front: [
      "1. Contenido: Presenta comentarios, puntajes o avisos de actividad sin respaldo verificable.",
      "3. Jerarquía / 4. Color y contraste: Destaca testimonios o insignias de popularidad junto a la llamada a la acción.",
      "2. Microtexto: Usa fórmulas genéricas o exageradas que simulan consenso.",
    ],
    contrapartes: {
      bp: null,
      fp: null,
      calm: null,
      consentful: null,
    },
  },
  {
    dpId: "dp-17",
    dpTitle: "17. Suscripción oculta",
    dpDescription:
      "La interfaz convierte una compra o prueba en una suscripción o cobro recurrente mediante una cláusula oculta o poco visible, sin avisos claros ni recordatorios posteriores.",
    back: "Busca mantener cobros periódicos sin que el usuario lo advierta o lo detenga, al provocar descuido, sorpresa o falta de seguimiento.",
    front: [
      "1. Contenido: Esconde la recurrencia del cobro o las condiciones de renovación en letra chica o apartados secundarios.",
      "4. Color y contraste: Atenúa el texto que advierte sobre pagos periódicos.",
      "10. Retroalimentación: Omite recordatorios claros antes o después de cada renovación.",
    ],
    contrapartes: {
      bp: {
        name: "Escotilla de escape",
        targetId: "bp-02",
        back: "Propone facilitar opciones claras y accesibles para cancelar o abandonar el servicio, para que el usuario no quede atado a cobros no deseados.",
        front: "8. Secuencia y flujo y 2. Microtexto. Cumple si: explica cómo cancelar de forma visible y permite darse de baja sin trabas.",
      },
      fp: null,
      calm: null,
      consentful: {
        name: "Aviso de acción próxima",
        targetId: "csp-08",
        back: "Propone avisar antes de ejecutar un cambio o cobro automático y pedir consentimiento claro justo cuando corresponde, para que la persona decida sabiendo qué pasará.",
        front: "1. Contenido, 2. Microtexto y 10. Retroalimentación. Cumple si: informa explícitamente la recurrencia antes de aceptar y notifica antes de renovar.",
      },
    },
  },
  {
    dpId: "dp-18",
    dpTitle: "18. Urgencia falsa",
    dpDescription:
      "La interfaz impone presión de tiempo artificial —como cuentas regresivas, ofertas supuestamente por vencer o plazos engañosos— para apurar una decisión.",
    back: "Busca que el usuario actúe rápido sin analizar críticamente, al provocar ansiedad, estrés o sensación de apuro.",
    front: [
      "9. Movimiento y temporalidad: Muestra relojes, contadores o cambios dinámicos que apuran el tiempo.",
      "4. Color y contraste: Usa tonos de urgencia o alto contraste para llamar la mirada al límite de tiempo.",
      "2. Microtexto: Redacta mensajes de cierre inminente o límite artificial.",
    ],
    contrapartes: {
      bp: {
        name: "Desacelerar",
        targetId: "bp-01",
        back: "Propone introducir pausas o fricción positiva en lugar de apurar, para que el usuario piense con calma y evite decisiones impulsivas o perjudiciales.",
        front: "9. Movimiento y temporalidad y 8. Secuencia y flujo. Cumple si: elimina la prisa artificial y da espacio para revisar sin presión.",
      },
      fp: {
        name: "Información no intrusiva",
        targetId: "fp-04",
        back: "Propone evitar disparadores que fuercen conductas no iniciadas por el usuario, para respetar su ritmo y autonomía.",
        front: "9. Movimiento y temporalidad y 2. Microtexto. Cumple si: no mete avisos de urgencia invasivos que empujen a actuar sin querer.",
      },
      calm: {
        name: "Movimiento veraz",
        targetId: "cp-07",
        back: "Propone usar movimiento solo para comunicar cambios reales y no para distraer ni apurar, para mantener una interfaz clara y confiable.",
        front: "9. Movimiento y temporalidad. Cumple si: las transiciones y avisos son breves, claros y honestos, sin contadores engañosos.",
      },
      consentful: null,
    },
  },
];

/* --------------------------------------------------------------------------
   9. Estado, referencias DOM y utilidades
   -------------------------------------------------------------------------- */
const state = {
  currentView: null,
  currentFamilyId: null,
};

let layersResizeHandler = null;

const appView = document.getElementById("app-view");
const sidebar = document.getElementById("sidebar-toc");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");
const menuToggle = document.getElementById("menu-toggle");
const tocAllPatterns = document.getElementById("toc-all-patterns");
const lightbox = document.getElementById("image-lightbox");
const lightboxStage = document.getElementById("lightbox-stage");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getPatternsByFamily(familyId) {
  return PATTERNS_DATA.filter((item) => item.family === familyId);
}

function getPatternById(id) {
  return PATTERNS_DATA.find((item) => item.id === id) || null;
}

function getComparisonByDpId(dpId) {
  return COMPARISONS_DATA.find((row) => row.dpId === dpId) || null;
}

function getLayerById(id) {
  return TEN_LAYERS.find((layer) => layer.id === Number(id)) || null;
}

function setTheme(theme) {
  document.body.dataset.theme = theme;
}

function populateSidebarPatterns() {
  Object.keys(FAMILIES).forEach((familyId) => {
    const listEl = document.querySelector(`[data-pattern-list="${familyId}"]`);
    if (!listEl) return;

    const family = FAMILIES[familyId];
    const patterns = getPatternsByFamily(familyId);

    const overviewItem = `
      <li class="toc__pattern-item">
        <a
          class="toc__pattern-link toc__pattern-link--family"
          href="#comparaciones/${familyId}"
          data-route="comparaciones/${familyId}"
        >
          Ver ${escapeHtml(family.tocLabel)}
        </a>
      </li>
    `;

    const itemsHtml = patterns
      .map((pattern) => {
        const num = String(pattern.number).padStart(2, "0");
        return `
          <li class="toc__pattern-item">
            <a
              class="toc__pattern-link"
              href="#comparaciones/${familyId}/${pattern.id}"
              data-route="patron/${pattern.id}"
            >
              <span class="toc__pattern-num">${num}</span>
              <span>${escapeHtml(pattern.name)}</span>
            </a>
          </li>
        `;
      })
      .join("");

    listEl.innerHTML = overviewItem + itemsHtml;
  });
}

function updateCounts() {
  Object.keys(FAMILIES).forEach((familyId) => {
    const countEl = document.querySelector(`[data-count-family="${familyId}"]`);
    if (countEl) {
      countEl.textContent = String(getPatternsByFamily(familyId).length);
    }
  });
}

function updateActiveNav(routeKey) {
  let activeLink = null;
  document.querySelectorAll("[data-route]").forEach((link) => {
    const isActive = link.dataset.route === routeKey;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
      activeLink = link;
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // Abrir automáticamente el acordeón de la familia activa cuando se navega dentro de "Todos los patrones"
  if (routeKey.startsWith("comparaciones/") || routeKey.startsWith("patron/")) {
    if (tocAllPatterns) tocAllPatterns.open = true;
    const familyId = routeKey.startsWith("patron/")
      ? getPatternById(routeKey.split("/")[1])?.family
      : routeKey.split("/")[1];

    // Acordeón exclusivo y sincronizado: cerrar cualquier otra familia abierta
    document.querySelectorAll("[data-family-accordion]").forEach((famAccordion) => {
      famAccordion.open = Boolean(familyId && famAccordion.dataset.familyAccordion === familyId);
    });
  }

  // Hacer scroll suave dentro del sidebar si el ítem activo quedó fuera de la vista
  if (activeLink && sidebar) {
    requestAnimationFrame(() => {
      activeLink.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
}

function closeMobileSidebar() {
  sidebar.classList.remove("is-open");
  sidebarBackdrop.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
}

function openMobileSidebar() {
  sidebar.classList.add("is-open");
  sidebarBackdrop.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
}

function renderMediaFrame({ src, alt, label, title, isZoom = false }) {
  const frameClass = isZoom ? "media-frame media-frame--zoom" : "media-frame";
  return `
    <div class="${frameClass}">
      <img
        src="${escapeHtml(src)}"
        alt="${escapeHtml(alt)}"
        loading="lazy"
        data-expected-src="${escapeHtml(src)}"
        data-caption="${escapeHtml(title)}"
      />
      <div class="media-placeholder" hidden>
        <span class="media-placeholder__badge">${escapeHtml(label)}</span>
        <p class="media-placeholder__title">${escapeHtml(title)}</p>
        <p class="media-placeholder__path">Imagen pendiente</p>
      </div>
    </div>
  `;
}

const lightboxZoom = {
  scale: 1,
  tx: 0,
  ty: 0,
  minScale: 1,
  maxScale: 4,
  pinchStartDist: 0,
  pinchStartScale: 1,
  panStartX: 0,
  panStartY: 0,
  panOriginX: 0,
  panOriginY: 0,
  isDragging: false,
  didDrag: false,
  lastTapTime: 0,
  lastTouchToggleAt: 0,
};

function clampLightboxPan() {
  if (!lightboxStage || !lightboxImg) return;
  if (lightboxZoom.scale <= 1.01) {
    lightboxZoom.tx = 0;
    lightboxZoom.ty = 0;
    return;
  }
  const rect = lightboxStage.getBoundingClientRect();
  const maxTx = ((lightboxZoom.scale - 1) * rect.width) / 2;
  const maxTy = ((lightboxZoom.scale - 1) * rect.height) / 2;
  lightboxZoom.tx = Math.max(-maxTx, Math.min(maxTx, lightboxZoom.tx));
  lightboxZoom.ty = Math.max(-maxTy, Math.min(maxTy, lightboxZoom.ty));
}

function applyLightboxTransform(smooth = false) {
  if (!lightboxImg || !lightboxStage) return;
  clampLightboxPan();
  lightboxImg.style.transition = smooth ? "transform 180ms ease" : "none";
  lightboxImg.style.transform = `translate3d(${lightboxZoom.tx}px, ${lightboxZoom.ty}px, 0) scale(${lightboxZoom.scale})`;
  lightboxStage.classList.toggle("is-zoomed", lightboxZoom.scale > 1.01);
}

function resetLightboxZoom() {
  lightboxZoom.scale = 1;
  lightboxZoom.tx = 0;
  lightboxZoom.ty = 0;
  lightboxZoom.pinchStartDist = 0;
  lightboxZoom.isDragging = false;
  lightboxZoom.didDrag = false;
  if (lightboxStage) lightboxStage.classList.remove("is-dragging", "is-zoomed");
  applyLightboxTransform(false);
}

function openLightboxFromImage(img) {
  if (!lightbox || !lightboxImg || img.hidden || !img.naturalWidth) return;
  resetLightboxZoom();
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  if (lightboxCaption) lightboxCaption.textContent = img.dataset.caption || img.alt;
  if (typeof lightbox.showModal === "function") {
    lightbox.showModal();
  }
}

function closeLightbox() {
  if (!lightbox) return;
  if (lightbox.open) lightbox.close();
  resetLightboxZoom();
}

function attachMediaFallbacks(container) {
  container.querySelectorAll(".media-frame img").forEach((img) => {
    const frame = img.closest(".media-frame");
    const placeholder = frame ? frame.querySelector(".media-placeholder") : null;

    const showPlaceholder = () => {
      img.hidden = true;
      if (placeholder) {
        placeholder.hidden = false;
        placeholder.style.display = "";
      }
      if (frame) {
        frame.classList.add("is-placeholder");
        frame.classList.remove("is-loaded");
      }
    };

    const showImage = () => {
      img.hidden = false;
      if (placeholder) {
        placeholder.hidden = true;
        placeholder.style.display = "none";
      }
      if (frame) {
        frame.classList.remove("is-placeholder");
        frame.classList.add("is-loaded");
      }
    };

    img.addEventListener("error", showPlaceholder);
    img.addEventListener("load", showImage);

    if (img.complete) {
      if (img.naturalWidth === 0) {
        showPlaceholder();
      } else {
        showImage();
      }
    }

    img.addEventListener("click", () => {
      openLightboxFromImage(img);
    });
  });
}

function renderPageNav(prev, next) {
  return `
    <nav class="page-nav" aria-label="Navegación de secciones">
      ${
        prev
          ? `<a class="btn-pill btn-ethical btn-pill--compact btn-pill--back" href="${prev.href}">${escapeHtml(prev.label)}</a>`
          : `<span></span>`
      }
      ${
        next
          ? `<a class="btn-pill btn-ethical btn-pill--compact" href="${next.href}">${escapeHtml(next.label)}</a>`
          : `<span></span>`
      }
    </nav>
  `;
}

function cleanupLayersResizeListener() {
  if (layersResizeHandler) {
    window.removeEventListener("resize", layersResizeHandler);
    layersResizeHandler = null;
  }
}

function wireLayersTableScroll() {
  cleanupLayersResizeListener();

  const topScroll = document.getElementById("layers-scroll-top");
  const topSpacer = document.getElementById("layers-scroll-spacer");
  const tableWrap = document.getElementById("layers-table-wrap");
  const tableEl = document.getElementById("layers-table");

  if (!topScroll || !topSpacer || !tableWrap || !tableEl) return;

  const syncSpacerWidth = () => {
    topSpacer.style.width = `${tableEl.scrollWidth}px`;
  };
  syncSpacerWidth();
  requestAnimationFrame(syncSpacerWidth);

  let syncing = false;
  topScroll.addEventListener("scroll", () => {
    if (syncing) return;
    syncing = true;
    tableWrap.scrollLeft = topScroll.scrollLeft;
    syncing = false;
  });
  tableWrap.addEventListener("scroll", () => {
    if (syncing) return;
    syncing = true;
    topScroll.scrollLeft = tableWrap.scrollLeft;
    syncing = false;
  });

  layersResizeHandler = syncSpacerWidth;
  window.addEventListener("resize", layersResizeHandler, { passive: true });
}

function scrollToIntroTarget(targetSection, targetLensId) {
  if (targetSection === "capas") {
    requestAnimationFrame(() => {
      const el = document.getElementById("intro-capas");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return;
  }

  if (targetSection === "lentes") {
    requestAnimationFrame(() => {
      if (targetLensId) {
        const lensEl = document.getElementById(`lens-${targetLensId}`);
        if (lensEl) {
          lensEl.open = true;
          lensEl.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      const el = document.getElementById("intro-lentes");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToPatternBlock(patternId) {
  requestAnimationFrame(() => {
    const targetEl = document.getElementById(`sheet-${patternId}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

/* --------------------------------------------------------------------------
   10. Vistas
   -------------------------------------------------------------------------- */
function renderIntro(targetSection = null, targetLensId = null) {
  setTheme("neutral");
  state.currentView = "intro";
  state.currentFamilyId = null;

  const activeRoute =
    targetSection === "capas"
      ? "intro/capas"
      : targetSection === "lentes"
        ? "intro/lentes"
        : "intro";
  updateActiveNav(activeRoute);

  const dpCount = getPatternsByFamily("dp").length;
  const totalCount = PATTERNS_DATA.length;
  const ethicalCount = totalCount - dpCount;

  const catalogParagraph = `Este manual reúne ${totalCount} patrones (${dpCount} oscuros y ${ethicalCount} éticos) para ayudarte a entrenar el ojo, auditar pantallas reales y defender decisiones de diseño transparentes. Aquí no solo verás qué hace cada patrón, sino cómo se construye gráficamente para lograr su efecto.`;

  const guideItemsHtml = INTRO_DATA.guideItems
    .map((item) => {
      const labelHtml = item.href
        ? `<a class="intro-guide__label" href="${item.href}">${escapeHtml(item.label)}</a>`
        : `<span class="intro-guide__label">${escapeHtml(item.label)}</span>`;
      return `<li class="intro-guide__item">${labelHtml} ${escapeHtml(item.text)}</li>`;
    })
    .join("");

  const familyCardsHtml = Object.values(FAMILIES)
    .map((family) => {
      const count = getPatternsByFamily(family.id).length;
      const cardTone = family.theme === "dark-pattern" ? "stat-card--dp" : "stat-card--ethical";
      return `
        <a class="stat-card ${cardTone}" href="#comparaciones/${family.id}">
          <span class="stat-card__number">${count}</span>
          <span class="stat-card__label">${escapeHtml(family.title)}</span>
        </a>
      `;
    })
    .join("");

  const rowsHtml = TEN_LAYERS.map(
    (layer) => `
      <tr>
        <td><span class="layer-num">${layer.id}</span></td>
        <td><div class="layer-name">${layer.id}. ${escapeHtml(layer.name)}</div></td>
        <td class="layer-desc">${escapeHtml(layer.description)}</td>
        <td class="layer-desc">${escapeHtml(layer.question)}</td>
      </tr>
    `
  ).join("");

  const accordionsHtml = FOUR_LENSES.map(
    (lens) => `
      <details class="accordion" id="lens-${lens.id}">
        <summary class="accordion__summary">${escapeHtml(lens.title)}</summary>
        <div class="accordion__content">
          ${lens.html}
        </div>
      </details>
    `
  ).join("");

  appView.innerHTML = `
    <section>
      <div class="hero-block">
        <h1 class="heading-h1">${escapeHtml(INTRO_DATA.title)}</h1>
        <p class="hero-block__subtitle">${escapeHtml(INTRO_DATA.subtitle)}</p>
        ${INTRO_DATA.paragraphs.map((p) => `<p class="body-1 hero-block__lead">${escapeHtml(p)}</p>`).join("")}
        <p class="body-1 hero-block__lead">${escapeHtml(catalogParagraph)}</p>
      </div>

      <div class="intro-guide" aria-label="Cómo navegar este manual">
        <h2 class="intro-guide__title">${escapeHtml(INTRO_DATA.guideTitle)}</h2>
        <ul class="intro-guide__list">
          ${guideItemsHtml}
        </ul>
        <p class="body-1 intro-guide__bridge">${escapeHtml(INTRO_DATA.toolsBridge)}</p>
      </div>

      <div class="stats-row" aria-label="Resumen por familia de patrones">
        ${familyCardsHtml}
      </div>

      <section class="intro-section" id="intro-capas" aria-labelledby="heading-capas">
        <div class="panel-block">
          <h2 class="heading-h2" id="heading-capas">10 capas gráficas</h2>
          <p class="body-1">${escapeHtml(TEN_LAYERS_INTRO)}</p>
        </div>

        <div class="layers-table-scroll">
          <div class="layers-scroll-top" id="layers-scroll-top" aria-hidden="true">
            <div class="layers-scroll-top__spacer" id="layers-scroll-spacer"></div>
          </div>
          <div class="layers-table-wrap" id="layers-table-wrap">
            <table class="layers-table" id="layers-table">
              <thead>
                <tr>
                  <th>N°</th>
                  <th>Capa</th>
                  <th>Qué regula en la interfaz</th>
                  <th>Pregunta clave de auditoría</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="intro-section" id="intro-lentes" aria-labelledby="heading-lentes">
        <div class="panel-block">
          <h2 class="heading-h2" id="heading-lentes">4 lentes de análisis</h2>
          <p class="body-1">${escapeHtml(LENSES_INTRO)}</p>
        </div>

        <div class="info-card">
          ${accordionsHtml}
        </div>
      </section>

      ${renderPageNav(null, { href: "#comparaciones", label: "Siguiente" })}
    </section>
  `;

  wireLayersTableScroll();

  if (targetSection) {
    scrollToIntroTarget(targetSection, targetLensId);
  }
}

function formatEthicalFront(frontText) {
  const marker = "Cumple si:";
  const idx = frontText.indexOf(marker);
  if (idx === -1) {
    return `<p style="margin: 0;">${escapeHtml(frontText)}</p>`;
  }
  const layersPart = frontText.slice(0, idx).replace(/^Capas:\s*/i, "").trim();
  const criteriaPart = frontText.slice(idx).trim();
  return `
    <span class="front-layer-name">${escapeHtml(layersPart)}</span>
    <p style="margin: 0;">${escapeHtml(criteriaPart)}</p>
  `;
}

/* Vista de comparación lado a lado: Dark Pattern ↔ 4 contrapartes éticas (pág. 5) */
function renderComparisonRow(row) {
  const familyOrder = [
    { key: "bp", label: "Bright Pattern" },
    { key: "fp", label: "Fair Pattern" },
    { key: "calm", label: "Calm Pattern" },
    { key: "consentful", label: "Consentful Pattern" },
  ];

  const counterpartCellsHtml = familyOrder
    .map(({ key, label }) => {
      const cp = row.contrapartes[key];
      if (!cp) {
        return `
          <div class="counterpart-cell counterpart-cell--empty">
            <span class="counterpart-cell__family">${escapeHtml(label)}</span>
            <p class="counterpart-cell__empty-text">No hay comparación en este patrón.</p>
          </div>
        `;
      }

      const targetImg = getPatternMainImage(cp.targetId);
      return `
        <div class="counterpart-cell">
          <div class="counterpart-cell__head">
            <span class="counterpart-cell__family">${escapeHtml(label)}</span>
            <span class="counterpart-cell__name">${escapeHtml(cp.name)}</span>
          </div>
          ${renderMediaFrame({
            src: targetImg,
            alt: `Ejemplo de ${cp.name}`,
            label,
            title: cp.name,
            isZoom: false,
          })}
          <div class="comparison-bf comparison-bf--light">
            <div>
              <strong>Back</strong>
              <p style="margin: 0;">${escapeHtml(cp.back)}</p>
            </div>
            <div>
              <strong>Front</strong>
              ${formatEthicalFront(cp.front)}
            </div>
          </div>
          <a class="counterpart-cell__link" href="#comparaciones/${key}/${cp.targetId}">Ver en listado</a>
        </div>
      `;
    })
    .join("");

  return `
    <article class="comparison-row" id="cmp-${row.dpId}">
      <div class="comparison-dp">
        <p class="comparison-dp__eyebrow">Dark pattern</p>
        <h2 class="comparison-dp__title">${escapeHtml(row.dpTitle)}</h2>
        ${renderMediaFrame({
          src: getPatternMainImage(row.dpId),
          alt: `Ejemplo de ${row.dpTitle}`,
          label: "Dark Pattern",
          title: row.dpTitle,
          isZoom: false,
        })}
        <p class="comparison-dp__desc">${escapeHtml(row.dpDescription)}</p>
        <div class="comparison-bf">
          <div>
            <strong>Back</strong>
            <p style="margin: 0;">${escapeHtml(row.back)}</p>
          </div>
          <div>
            <strong>Front</strong>
            <ul>
              ${row.front
                .map((line) => {
                  const colonIdx = line.indexOf(":");
                  if (colonIdx === -1) {
                    return `<li>${escapeHtml(line)}</li>`;
                  }
                  const label = line.slice(0, colonIdx + 1);
                  const rest = line.slice(colonIdx + 1).trim();
                  return `<li><span class="front-layer-name">${escapeHtml(label)}</span> ${escapeHtml(rest)}</li>`;
                })
                .join("")}
            </ul>
          </div>
        </div>
        <div class="comparison-dp__footer">
          <a class="btn-pill btn-dp btn-pill--compact" href="#comparaciones/dp/${row.dpId}">
            Ver análisis de capas
          </a>
        </div>
      </div>

      <div class="comparison-counterparts">
        <p class="comparison-counterparts__heading">Contra partes</p>
        <div class="counterpart-grid">
          ${counterpartCellsHtml}
        </div>
      </div>
    </article>
  `;
}

function renderSideBySideComparisons() {
  cleanupLayersResizeListener();
  state.currentView = "comparisons";
  state.currentFamilyId = null;
  setTheme("neutral");
  updateActiveNav("comparaciones-matriz");

  appView.innerHTML = `
    <section>
      <div class="panel-block">
        <p class="eyebrow">Patrones éticos vs Dark Patterns</p>
        <h1 class="heading-h1">Comparaciones</h1>
        <p class="body-1">
          Comparación lado a lado de los 18 Dark Patterns frente a sus contrapartes éticas en Bright, Fair, Calm y Consentful Patterns.
        </p>
      </div>

      <div class="comparison-list" id="comparison-results">
        ${COMPARISONS_DATA.map(renderComparisonRow).join("")}
      </div>

      ${renderPageNav(
        { href: "#intro", label: "Anterior" },
        { href: "#comparaciones/dp", label: "Siguiente" }
      )}
    </section>
  `;

  attachMediaFallbacks(document.getElementById("comparison-results"));
}

/* Ficha de familia (págs. 6–10) con imagen principal + 3 capas */
function renderFamilySheetCard(pattern) {
  const family = FAMILIES[pattern.family];

  const layersHtml = pattern.layers
    .map(
      (layer) => `
        <div class="mini-layer-card">
          ${renderMediaFrame({
            src: layer.zoomImage,
            alt: layer.zoomAlt,
            label: `Recorte · Capa ${layer.layerId}`,
            title: layer.title,
            isZoom: true,
          })}
          <h3 class="mini-layer-card__title">${escapeHtml(layer.title)}:</h3>
          <p class="mini-layer-card__text">${escapeHtml(layer.explanation)}</p>
        </div>
      `
    )
    .join("");

  return `
    <article class="family-sheet" id="sheet-${pattern.id}">
      <div class="family-sheet__header">
        <h2 class="pattern-card__title">${pattern.number}. ${escapeHtml(pattern.name)}</h2>
      </div>
      <div class="family-sheet__grid">
        <div>
          ${renderMediaFrame({
            src: pattern.mainImage,
            alt: pattern.mainImageAlt,
            label: family.singularLabel,
            title: pattern.name,
            isZoom: false,
          })}
          <p class="body-2" style="margin-top: 14px; margin-bottom: 0;">${escapeHtml(pattern.description)}</p>
        </div>
        <div class="family-sheet__layers">
          ${layersHtml}
        </div>
      </div>
    </article>
  `;
}

function renderFamilyView(familyId, targetPatternId = null) {
  const family = FAMILIES[familyId];
  if (!family) {
    renderSideBySideComparisons();
    return;
  }

  cleanupLayersResizeListener();
  state.currentView = "family";
  state.currentFamilyId = family.id;
  setTheme(family.theme);

  const activeRoute =
    targetPatternId && getPatternById(targetPatternId)?.family === family.id
      ? `patron/${targetPatternId}`
      : `comparaciones/${family.id}`;
  updateActiveNav(activeRoute);

  const order = ["dp", "bp", "fp", "calm", "consentful"];
  const idx = order.indexOf(family.id);
  const prevNav =
    idx > 0
      ? { href: `#comparaciones/${order[idx - 1]}`, label: "Anterior" }
      : { href: "#comparaciones", label: "Anterior" };
  const nextNav =
    idx < order.length - 1
      ? { href: `#comparaciones/${order[idx + 1]}`, label: "Siguiente" }
      : { href: "#aportes", label: "Siguiente" };

  const list = getPatternsByFamily(family.id);

  appView.innerHTML = `
    <section>
      <div class="panel-block">
        <p class="eyebrow">${list.length} patrones</p>
        <h1 class="heading-h1">${escapeHtml(family.title)}</h1>
        <p class="body-1">${escapeHtml(family.summary)}</p>
      </div>

      <div class="family-sheet-list" id="family-sheets">
        ${list.map(renderFamilySheetCard).join("")}
      </div>

      ${renderPageNav(prevNav, nextNav)}
    </section>
  `;

  attachMediaFallbacks(document.getElementById("family-sheets"));

  if (targetPatternId && getPatternById(targetPatternId)?.family === family.id) {
    scrollToPatternBlock(targetPatternId);
  }
}

/* Aportes (pág. 1) */
function renderSources() {
  cleanupLayersResizeListener();
  state.currentView = "sources";
  state.currentFamilyId = null;
  setTheme("neutral");
  updateActiveNav("aportes");

  const blocksHtml = SOURCES_DATA.map(
    (group) => `
      <article class="source-block">
        <p class="eyebrow" style="margin-bottom: 10px;">${escapeHtml(group.category)}</p>
        ${group.entries
          .map(
            (entry) => `
              <div class="source-entry">
                ${
                  entry.url
                    ? `<a class="source-entry__url" href="${escapeHtml(entry.url)}" target="_blank" rel="noopener noreferrer">[${escapeHtml(entry.url)}]</a>`
                    : ""
                }
                ${
                  entry.pdfUrl
                    ? `<a class="source-entry__url" href="${escapeHtml(entry.pdfUrl)}" target="_blank" rel="noopener noreferrer" style="display: block;">${escapeHtml(entry.pdfLabel || entry.pdfUrl)}</a>`
                    : ""
                }
                ${entry.author ? `<p class="body-2" style="margin-bottom: 8px;">${escapeHtml(entry.author)}</p>` : ""}
                ${entry.contribution ? `<p class="body-2" style="margin-bottom: 8px;">${escapeHtml(entry.contribution)}</p>` : ""}
                ${entry.why ? `<p class="body-2" style="margin-bottom: 0;">${escapeHtml(entry.why)}</p>` : ""}
              </div>
            `
          )
          .join("")}
      </article>
    `
  ).join("");

  appView.innerHTML = `
    <section>
      <div class="panel-block">
        <h1 class="heading-h1">Aportes</h1>
        <p class="body-1">${escapeHtml(SOURCES_INTRO)}</p>
      </div>

      ${blocksHtml}

      ${renderPageNav(
        { href: "#comparaciones/consentful", label: "Anterior" },
        { href: "#intro", label: "Siguiente" }
      )}
    </section>
  `;
}

/* --------------------------------------------------------------------------
   11. Enrutador por hash
   -------------------------------------------------------------------------- */
function handleRoute() {
  const rawHash = window.location.hash.replace(/^#/, "").trim();
  const [section, param, subParam] = rawHash.split("/");

  closeMobileSidebar();

  switch (section) {
    case "":
    case "intro": {
      const targetSection = param === "capas" || param === "lentes" ? param : null;
      const targetLensId = targetSection === "lentes" ? subParam || null : null;
      const activeRoute =
        targetSection === "capas"
          ? "intro/capas"
          : targetSection === "lentes"
            ? "intro/lentes"
            : "intro";

      if (state.currentView === "intro") {
        updateActiveNav(activeRoute);
        scrollToIntroTarget(targetSection, targetLensId);
      } else {
        renderIntro(targetSection, targetLensId);
        if (!targetSection) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }
      return;
    }
    case "capas":
      if (state.currentView === "intro") {
        updateActiveNav("intro/capas");
        scrollToIntroTarget("capas", null);
      } else {
        renderIntro("capas", null);
      }
      return;
    case "lentes":
      if (state.currentView === "intro") {
        updateActiveNav("intro/lentes");
        scrollToIntroTarget("lentes", param || null);
      } else {
        renderIntro("lentes", param || null);
      }
      return;
    case "comparaciones": {
      if (!param) {
        renderSideBySideComparisons();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      const validFamily = FAMILIES[param];
      if (!validFamily) {
        renderSideBySideComparisons();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      const targetPattern =
        subParam && getPatternById(subParam)?.family === param ? subParam : null;

      if (state.currentView === "family" && state.currentFamilyId === param) {
        if (targetPattern) {
          updateActiveNav(`patron/${targetPattern}`);
          scrollToPatternBlock(targetPattern);
        } else {
          updateActiveNav(`comparaciones/${param}`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        renderFamilyView(param, targetPattern);
        if (!targetPattern) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }
      return;
    }
    case "patron": {
      const pattern = getPatternById(param);
      if (!pattern) {
        renderSideBySideComparisons();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      if (state.currentView === "family" && state.currentFamilyId === pattern.family) {
        updateActiveNav(`patron/${pattern.id}`);
        scrollToPatternBlock(pattern.id);
      } else {
        renderFamilyView(pattern.family, pattern.id);
      }
      return;
    }
    case "aportes":
      renderSources();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    default:
      renderIntro(null, null);
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
  }
}

/* --------------------------------------------------------------------------
   12. Eventos globales e inicialización
   -------------------------------------------------------------------------- */
menuToggle.addEventListener("click", () => {
  if (sidebar.classList.contains("is-open")) {
    closeMobileSidebar();
  } else {
    openMobileSidebar();
  }
});

sidebarBackdrop.addEventListener("click", closeMobileSidebar);

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("close", resetLightboxZoom);
  lightbox.addEventListener("click", (event) => {
    if (lightboxZoom.didDrag) {
      lightboxZoom.didDrag = false;
      return;
    }
    if (event.target === lightbox || event.target === lightboxStage || event.target.classList.contains("lightbox__content")) {
      closeLightbox();
    }
  });
}

if (lightboxStage && lightboxImg) {
  const getTouchDistance = (touches) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  lightboxStage.addEventListener("dblclick", (event) => {
    event.preventDefault();
    if (Date.now() - lightboxZoom.lastTouchToggleAt < 600) return;
    lightboxZoom.scale = lightboxZoom.scale > 1.2 ? 1 : 2.5;
    if (lightboxZoom.scale === 1) {
      lightboxZoom.tx = 0;
      lightboxZoom.ty = 0;
    }
    applyLightboxTransform(true);
  });

  lightboxStage.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length === 2) {
        lightboxZoom.isDragging = false;
        lightboxZoom.pinchStartDist = getTouchDistance(event.touches);
        lightboxZoom.pinchStartScale = lightboxZoom.scale;
      } else if (event.touches.length === 1) {
        const now = Date.now();
        if (now - lightboxZoom.lastTapTime < 280) {
          lightboxZoom.scale = lightboxZoom.scale > 1.2 ? 1 : 2.5;
          if (lightboxZoom.scale === 1) {
            lightboxZoom.tx = 0;
            lightboxZoom.ty = 0;
          }
          applyLightboxTransform(true);
          lightboxZoom.lastTapTime = 0;
          lightboxZoom.lastTouchToggleAt = now;
          return;
        }
        lightboxZoom.lastTapTime = now;

        if (lightboxZoom.scale > 1.01) {
          lightboxZoom.isDragging = true;
          lightboxZoom.didDrag = false;
          lightboxZoom.panStartX = event.touches[0].clientX;
          lightboxZoom.panStartY = event.touches[0].clientY;
          lightboxZoom.panOriginX = lightboxZoom.tx;
          lightboxZoom.panOriginY = lightboxZoom.ty;
          lightboxStage.classList.add("is-dragging");
        }
      }
    },
    { passive: true }
  );

  lightboxStage.addEventListener(
    "touchmove",
    (event) => {
      if (event.touches.length === 2 && lightboxZoom.pinchStartDist > 0) {
        event.preventDefault();
        const dist = getTouchDistance(event.touches);
        const nextScale = (lightboxZoom.pinchStartScale * dist) / lightboxZoom.pinchStartDist;
        lightboxZoom.scale = Math.max(
          lightboxZoom.minScale,
          Math.min(lightboxZoom.maxScale, nextScale)
        );
        applyLightboxTransform(false);
      } else if (event.touches.length === 1 && lightboxZoom.isDragging && lightboxZoom.scale > 1.01) {
        event.preventDefault();
        const dx = event.touches[0].clientX - lightboxZoom.panStartX;
        const dy = event.touches[0].clientY - lightboxZoom.panStartY;
        if (Math.hypot(dx, dy) > 4) lightboxZoom.didDrag = true;
        lightboxZoom.tx = lightboxZoom.panOriginX + dx;
        lightboxZoom.ty = lightboxZoom.panOriginY + dy;
        applyLightboxTransform(false);
      }
    },
    { passive: false }
  );

  lightboxStage.addEventListener("touchend", (event) => {
    if (event.touches.length < 2) {
      lightboxZoom.pinchStartDist = 0;
    }
    if (event.touches.length === 0) {
      lightboxZoom.isDragging = false;
      lightboxStage.classList.remove("is-dragging");
      if (lightboxZoom.scale <= 1.02) {
        lightboxZoom.scale = 1;
        lightboxZoom.tx = 0;
        lightboxZoom.ty = 0;
        applyLightboxTransform(true);
      }
    }
  });
}

window.addEventListener("hashchange", handleRoute);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    closeMobileSidebar();
  }
});

// Solo una familia abierta a la vez dentro de "Todos los patrones"
document.querySelectorAll("[data-family-accordion]").forEach((famAccordion) => {
  const summary = famAccordion.querySelector(":scope > summary");
  if (!summary) return;
  summary.addEventListener("click", () => {
    if (!famAccordion.open) {
      document.querySelectorAll("[data-family-accordion]").forEach((other) => {
        if (other !== famAccordion) other.open = false;
      });
    }
  });
});

// Al hacer clic en "Todos los patrones" (abrir o cerrar), cerrar todas las familias anidadas internas
const tocAllPatternsSummary = tocAllPatterns ? tocAllPatterns.querySelector(":scope > summary") : null;
if (tocAllPatternsSummary) {
  tocAllPatternsSummary.addEventListener("click", () => {
    document.querySelectorAll("[data-family-accordion]").forEach((famAccordion) => {
      famAccordion.open = false;
    });
  });
}

// Si el usuario hace clic de nuevo en el enlace hash ya activo (ej. un patrón o ancla),
// forzar el desplazamiento suave aunque no se dispare hashchange.
if (sidebar) {
  sidebar.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.getAttribute("href") === window.location.hash) {
      closeMobileSidebar();
      handleRoute();
    }
  });
}

populateSidebarPatterns();
updateCounts();
handleRoute();
