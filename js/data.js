/* =========================================================
   Ethos · Kit Ético para Videojuegos
   Contenido de la metodología (valores, cartas, dimensiones…)
   Editar aquí para cambiar textos sin tocar la lógica.
   ========================================================= */

window.ETHOS_DATA = {
  /* ---------- Valores y su consecuencia posible (Fase 1 → Fase 3) ---------- */
  values: {
    competencia:   { name: 'Competencia',    risk: 'Exclusión',               q: '¿Podría {a} sentirse excluido o insuficiente al compararse con otros jugadores?' },
    cooperacion:   { name: 'Cooperación',    risk: 'Presión grupal',          q: '¿Podría {a} sentirse obligado a jugar para no fallarle al grupo?' },
    exploracion:   { name: 'Exploración',    risk: 'Exposición a contenido no apto', q: '¿Explorar libremente podría llevar a {a} a contenidos o interacciones para las que no está preparado?' },
    creatividad:   { name: 'Creatividad',    risk: 'Exposición al juicio',    q: '¿Lo que {a} crea o comparte podría exponerlo a burlas, juicio o acoso?' },
    superacion:    { name: 'Superación',     risk: 'Frustración',             q: '¿La dificultad podría generar en {a} frustración o ansiedad por rendimiento?' },
    persistencia:  { name: 'Persistencia',   risk: 'Dependencia',             q: '¿Podría {a} sentir que debe volver cada día para no perder algo?' },
    eficiencia:    { name: 'Eficiencia',     risk: 'Sobreexigencia',          q: '¿Podría {a} sentir que solo existe una forma "correcta" y agotadora de jugar?' },
    coleccionismo: { name: 'Coleccionismo',  risk: 'Acumulación compulsiva',  q: '¿Podría {a} gastar tiempo o dinero de más para completar una colección?' },
    reconocimiento:{ name: 'Reconocimiento social', risk: 'Comparación social', q: '¿La visibilidad pública de logros podría afectar la autoestima de {a}?' },
    recompensa:    { name: 'Recompensa',     risk: 'Compulsividad',           q: '¿Las recompensas podrían empujar a {a} a jugar o gastar sin control?' },
    libertad:      { name: 'Libertad',       risk: 'Desorientación',          q: '¿Tanta libertad podría dejar a {a} sin saber qué hacer y hacerlo abandonar?' },
    inmersion:     { name: 'Inmersión',      risk: 'Aislamiento',             q: '¿La inmersión podría desplazar otras actividades, descanso o vínculos de {a}?' }
  },

  /* ---------- Fase 1 · Baraja de preguntas sorpresa ---------- */
  cards: [
    {
      id: 'c1', title: '¿Qué comportamientos premia el juego?',
      hint: 'Piensen en qué acciones reciben recompensas, sonidos, desbloqueos o reconocimiento.',
      options: [
        { label: 'Ser mejor que otros', values: ['competencia'] },
        { label: 'Avanzar pese a fallar', values: ['superacion'] },
        { label: 'Descubrir algo oculto', values: ['exploracion'] },
        { label: 'Ayudar a otros jugadores', values: ['cooperacion'] }
      ]
    },
    {
      id: 'c2', title: '¿Qué motiva a seguir jugando?',
      hint: '¿Qué hace que alguien vuelva mañana? ¿Qué pierde si no vuelve?',
      options: [
        { label: 'Recompensas diarias o rachas', values: ['persistencia', 'recompensa'] },
        { label: 'Completar la colección', values: ['coleccionismo'] },
        { label: 'Subir en el ranking', values: ['competencia', 'reconocimiento'] },
        { label: 'Saber qué pasa en la historia', values: ['inmersion', 'exploracion'] }
      ]
    },
    {
      id: 'c3', title: '¿Qué tipo de jugador parece ser el ideal?',
      hint: 'Si el juego pudiera elegir a su jugador perfecto, ¿cómo se comportaría?',
      options: [
        { label: 'El que juega todos los días', values: ['persistencia'] },
        { label: 'El que optimiza cada partida', values: ['eficiencia', 'competencia'] },
        { label: 'El que crea y comparte', values: ['creatividad', 'reconocimiento'] },
        { label: 'El que juega en equipo', values: ['cooperacion'] }
      ]
    },
    {
      id: 'c4', title: '¿Qué ocurre cuando el jugador falla?',
      hint: 'El castigo también comunica valores: dice qué se espera de quien juega.',
      options: [
        { label: 'Reintenta sin castigo', values: ['superacion', 'libertad'] },
        { label: 'Pierde progreso o recursos', values: ['superacion', 'eficiencia'] },
        { label: 'Puede pagar para continuar', values: ['recompensa'] },
        { label: 'El equipo lo ayuda a recuperarse', values: ['cooperacion'] }
      ]
    },
    {
      id: 'c5', title: '¿Cómo se gana reconocimiento?',
      hint: '¿Quién ve los logros? ¿Qué se muestra públicamente y qué no?',
      options: [
        { label: 'Rankings públicos', values: ['competencia', 'reconocimiento'] },
        { label: 'Logros e insignias visibles', values: ['coleccionismo', 'reconocimiento'] },
        { label: 'Contenido creado por el jugador', values: ['creatividad'] },
        { label: 'Aportes al grupo o clan', values: ['cooperacion', 'reconocimiento'] }
      ]
    },
    {
      id: 'c6', title: '¿Cuánto control tiene el jugador sobre su experiencia?',
      hint: '¿Puede decidir el ritmo, el camino, la forma de jugar?',
      options: [
        { label: 'Mundo abierto sin rumbo fijo', values: ['libertad', 'exploracion'] },
        { label: 'Ruta guiada con objetivos claros', values: ['eficiencia', 'superacion'] },
        { label: 'Herramientas para construir', values: ['creatividad', 'libertad'] },
        { label: 'Decisiones que cambian la historia', values: ['libertad', 'inmersion'] }
      ]
    },
    {
      id: 'c7', title: '¿Qué hace que una sesión dure más de lo planeado?',
      hint: 'El "una partida más": ¿de dónde viene?',
      options: [
        { label: 'Recompensas aleatorias', values: ['recompensa'] },
        { label: 'Eventos por tiempo limitado', values: ['persistencia', 'recompensa'] },
        { label: 'Compromiso con el equipo', values: ['cooperacion'] },
        { label: 'Un mundo absorbente', values: ['inmersion'] }
      ]
    },
    {
      id: 'c8', title: '¿Qué se puede obtener con dinero real?',
      hint: 'Lo que se vende dice mucho de lo que el juego considera valioso.',
      options: [
        { label: 'Nada, no hay compras', values: [] },
        { label: 'Cosméticos', values: ['reconocimiento', 'coleccionismo'] },
        { label: 'Ventajas de juego', values: ['competencia', 'eficiencia'] },
        { label: 'Cajas o sobres aleatorios', values: ['recompensa', 'coleccionismo'] }
      ]
    }
  ],

  /* ---------- Fase 2 · Radar de fugas ---------- */
  dimensions: [
    { id: 'edad',        name: 'Edad',                  suggestions: ['Adolescente de 13–17 años', 'Niño o niña menor de 12', 'Adulto de 60+'] },
    { id: 'capacidades', name: 'Capacidades',           suggestions: ['Jugador con baja visión', 'Jugador con movilidad reducida', 'Jugador neurodivergente'] },
    { id: 'familia',     name: 'Contexto familiar',     suggestions: ['Niño que usa la cuenta de un familiar', 'Madre o padre que juega con sus hijos', 'Persona con poco tiempo libre'] },
    { id: 'emocional',   name: 'Condición emocional',   suggestions: ['Persona con ansiedad', 'Persona en un momento de soledad', 'Persona con tendencia compulsiva'] },
    { id: 'digital',     name: 'Nivel digital',         suggestions: ['Primera vez con un videojuego', 'Baja alfabetización digital', 'Persona que no entiende las compras in-app'] },
    { id: 'idioma',      name: 'Idioma',                suggestions: ['Jugador que no domina el idioma del juego', 'Persona con dificultades de lectura'] },
    { id: 'cultura',     name: 'Cultura',               suggestions: ['Jugador con otros referentes culturales', 'Comunidad con normas sociales distintas'] },
    { id: 'economia',    name: 'Situación económica',   suggestions: ['Jugador sin ingresos propios', 'Persona en situación económica precaria', 'Dispositivo de gama baja o conexión limitada'] },
    { id: 'experiencia', name: 'Experiencia previa',    suggestions: ['Jugador casual sin experiencia en el género', 'Jugador que vuelve tras años sin jugar'] }
  ],

  /* ---------- Fase 2 · Cartas "¿Y si…?" ---------- */
  whatIf: [
    { q: '¿Y si tuviera 13 años?',                       name: 'Adolescente de 13 años',          dim: 'edad',        vuln: 3 },
    { q: '¿Y si compartiera la cuenta con otra persona?', name: 'Persona que comparte la cuenta',   dim: 'familia',     vuln: 2 },
    { q: '¿Y si jugara durante muchas horas al día?',     name: 'Jugador de muchas horas diarias', dim: 'emocional',   vuln: 3 },
    { q: '¿Y si tuviera dificultades de atención?',       name: 'Jugador con dificultades de atención', dim: 'capacidades', vuln: 2 },
    { q: '¿Y si no pudiera pagar?',                       name: 'Jugador sin poder de compra',     dim: 'economia',    vuln: 2 },
    { q: '¿Y si no entendiera el idioma?',                name: 'Jugador de otro idioma',          dim: 'idioma',      vuln: 1 },
    { q: '¿Y si nunca hubiera jugado antes?',             name: 'Jugador primerizo',               dim: 'experiencia', vuln: 1 },
    { q: '¿Y si estuviera pasando por un mal momento?',   name: 'Persona en un momento difícil',   dim: 'emocional',   vuln: 3 }
  ],

  vulnLabels: { 1: 'Baja', 2: 'Media', 3: 'Alta' },

  /* ---------- Fase 4 · Cartas de mitigación ---------- */
  mitigations: [
    { id: 'transparentar', name: 'Transparentar',        desc: 'Mostrar probabilidades, costos reales y reglas ocultas.' },
    { id: 'limitar',       name: 'Limitar',              desc: 'Poner topes de tiempo, gasto o intentos.' },
    { id: 'informar',      name: 'Informar',             desc: 'Explicar al jugador qué está pasando y por qué.' },
    { id: 'personalizar',  name: 'Personalizar',         desc: 'Ajustar dificultad, ritmo o notificaciones a cada jugador.' },
    { id: 'advertir',      name: 'Advertir',             desc: 'Avisar antes de acciones riesgosas o irreversibles.' },
    { id: 'alternativas',  name: 'Dar alternativas',     desc: 'Ofrecer otro camino para obtener el mismo valor.' },
    { id: 'controles',     name: 'Incorporar controles', desc: 'Controles parentales, pausas, opt-out, reportes.' }
  ],

  checkpoint: [
    { id: 'valor',     q: '¿Mantiene el valor del juego?' },
    { id: 'riesgo',    q: '¿Reduce el riesgo identificado?' },
    { id: 'autonomia', q: '¿Respeta la autonomía del jugador?' }
  ],

  itemSuggestions: ['Rachas diarias', 'Cajas de botín', 'Ranking global', 'Chat abierto', 'Misiones cooperativas', 'Pase de batalla', 'Apuestas o inversiones', 'Notificaciones push', 'Eventos por tiempo limitado'],

  phases: [
    { n: 1, tag: 'Identificar', name: 'Valores del juego',      short: 'Valores',    desc: 'Reconoce qué premia tu juego y qué conductas está haciendo deseables.' },
    { n: 2, tag: 'Anticipar',   name: 'Usuarios no previstos',  short: 'Usuarios',   desc: 'Amplía la mirada más allá del usuario ideal y descubre perfiles invisibles.' },
    { n: 3, tag: 'Priorizar',   name: 'Tensiones éticas',       short: 'Tensiones',  desc: 'Relaciona valor, usuario y consecuencia para priorizar riesgos reales.' },
    { n: 4, tag: 'Proponer',    name: 'Respuestas éticas',      short: 'Respuestas', desc: 'Convierte cada tensión en una decisión concreta de mitigación o rediseño.' }
  ]
};
