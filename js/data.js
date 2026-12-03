/* =========================================================
   Ethos · Kit Ético para Videojuegos
   Contenido de la metodología. Editar aquí para cambiar textos sin tocar la lógica.

   IMPORTANTE para los enlaces compartidos: en cada lista, agregar elementos
   SOLO AL FINAL. Reordenar o borrar rompe los enlaces que ya se enviaron.
   ========================================================= */

window.ETHOS_CONFIG = {
  // Correo del equipo que revisa las candidaturas al sello. Si queda vacío,
  // el correo se abre sin destinatario para que el equipo lo complete.
  sealEmail: '',
  sealName: 'sello Ethos'
};

window.ETHOS_DATA = {
  /* ---------- Etapa 01 · Pilares del diseño y monetización ----------
     Cada pilar trae sus mecánicas y las consecuencias que puede revelar.
     La consecuencia i se asocia a la mecánica (i mod nº de mecánicas). */
  pillars: [
    { id: 'endless',       label: 'Experiencias sin fin',  type: 'value',        mechanics: ['Rachas diarias', 'Contenido infinito'],                     consequences: ['Pérdida de noción del tiempo', 'Dificultad para abandonar la sesión'] },
    { id: 'collaboration', label: 'Colaboración',          type: 'value',        mechanics: ['Misiones grupales', 'Recompensa compartida'],               consequences: ['Presión del grupo para seguir jugando', 'Culpa por abandonar al equipo'] },
    { id: 'easy-reward',   label: 'Gratificación fácil',   type: 'value',        mechanics: ['Recompensa frecuente', 'Feedback inmediato'],               consequences: ['Baja tolerancia a la espera', 'Búsqueda compulsiva de recompensas'] },
    { id: 'competition',   label: 'Competencia',           type: 'value',        mechanics: ['Ranking público', 'Temporadas competitivas'],               consequences: ['Ansiedad por rendimiento', 'Exclusión de jugadores menos hábiles'] },
    { id: 'collection',    label: 'Coleccionismo',         type: 'value',        mechanics: ['Colecciones limitadas', 'Rareza de objetos'],               consequences: ['Miedo a perder contenido', 'Acumulación por encima del disfrute'] },
    { id: 'freedom',       label: 'Libertad de elección',  type: 'value',        mechanics: ['Mundo abierto', 'Decisiones irreversibles'],                consequences: ['Desorientación o parálisis', 'Penalización por decisiones poco informadas'] },
    { id: 'ads',           label: 'Publicidad',            type: 'monetization', mechanics: ['Anuncios recompensados', 'Interrupciones publicitarias'],   consequences: ['Aceptación automática para evitar esperas', 'Exposición comercial desproporcionada'] },
    { id: 'loot',          label: 'Cajas de recompensa',   type: 'monetization', mechanics: ['Recompensa aleatoria', 'Probabilidades ocultas'],           consequences: ['Gasto impulsivo', 'Normalización de patrones similares a apuestas'] },
    { id: 'battle-pass',   label: 'Pase de temporada',     type: 'monetization', mechanics: ['Pase de batalla', 'Contenido por tiempo limitado'],         consequences: ['Presión por completar tareas', 'Compra motivada por miedo a perder contenido'] },
    { id: 'pay-skip',      label: 'Pago para avanzar',     type: 'monetization', mechanics: ['Aceleradores de progreso', 'Energía limitada'],             consequences: ['Frustración diseñada para promover gasto', 'Desventaja para quien no paga'] },
    { id: 'cosmetics',     label: 'Venta de cosméticos',   type: 'monetization', mechanics: ['Tienda cosmética', 'Identidad social'],                     consequences: ['Presión social por la apariencia', 'Gasto para obtener reconocimiento'] }
  ],

  typeLabels: { value: 'Valor', monetization: 'Monetización' },

  /* Niveles de intencionalidad de una consecuencia */
  intentionality: [
    { id: 'central',       label: 'Intencionado y central' },
    { id: 'intentional',   label: 'Intencionado, no central' },
    { id: 'unintentional', label: 'No intencionado' }
  ],

  /* ---------- Etapa 02 · Radar de entorno y cartas de situación ----------
     Cada elemento es un vínculo que puede rodear al jugador ideal (eje del radar).
     Los que el equipo activa en el radar se convierten en cartas de situación. */
  situations: [
    { id: 'young',        relation: 'Hijos o familiares menores',       actor: 'Jugador de 13 años',
      blindSpot: 'La persona ideal podría ser padre, madre o convivir con un menor que también accede al juego.',
      situation: 'Tiene una actividad fuera del juego y no puede ingresar durante un día. Al regresar, descubre que perdió su secuencia de recompensas.' },
    { id: 'family',       relation: 'Responsabilidades familiares',     actor: 'Persona adulta con alguien a su cuidado',
      blindSpot: 'El tiempo disponible puede interrumpirse por cuidados, tareas domésticas o emergencias.',
      situation: 'Debe abandonar una sesión o evento sin aviso y, al volver, encuentra una penalización o una oportunidad perdida.' },
    { id: 'shared',       relation: 'Cuenta o dispositivo compartido',  actor: 'Persona con cuenta compartida',
      blindSpot: 'El progreso, los métodos de pago y las decisiones pueden pertenecer a más de una persona.',
      situation: 'Otra persona usa un recurso, realiza una compra o modifica el progreso sin que pueda distinguirse quién tomó la decisión.' },
    { id: 'friends',      relation: 'Amistades y grupo social',         actor: 'Amigo que intenta seguir el ritmo del grupo',
      blindSpot: 'La motivación social puede convertirse en presión para jugar, gastar o no abandonar.',
      situation: 'El resto avanza o recibe recompensas mientras no está conectado, y siente que debe jugar o gastar para no quedar fuera.' },
    { id: 'observer',     relation: 'Personas que observan',            actor: 'Menor que primero conoce el juego como espectador',
      blindSpot: 'Streams, amistades o familiares pueden enseñar el juego a alguien fuera del público definido.',
      situation: 'Reproduce una conducta sin comprender sus costes, probabilidades o límites.' },
    { id: 'novice',       relation: 'Experiencia y alfabetización',     actor: 'Jugador sin experiencia previa',
      blindSpot: 'No todas las personas comprenden monedas, probabilidades, rachas o decisiones irreversibles.',
      situation: 'Interpreta una señal, recompensa o penalización como obligatoria porque no reconoce las convenciones del sistema.' },
    { id: 'outside-life', relation: 'Vida fuera del juego',             actor: 'Jugador con estudio, trabajo o actividades externas',
      blindSpot: 'Su disponibilidad cambia y puede romper secuencias que el diseño supone continuas.',
      situation: 'No puede conectarse cuando el sistema lo espera y pierde progreso, recompensas o acceso a su grupo.' }
  ],

  /* Niveles del radar: cuán presente está ese vínculo en el entorno del jugador ideal */
  radarLevels: ['Ocasional', 'Frecuente', 'Constante'],

  analysisQuestions: [
    { id: 'behavior',       q: '¿Qué comportamiento o consecuencia podría incentivar?' },
    { id: 'feeling',        q: '¿Qué podría sentir o interpretar el jugador?' },
    { id: 'proportional',   q: '¿La recompensa o pérdida es proporcional a la decisión de no jugar?' },
    { id: 'responsibility', q: '¿Qué responsabilidad tiene el equipo?' }
  ],

  /* ---------- Etapa 03 · Preguntas guía de la matriz ---------- */
  severityPrompts: ['¿Qué pierde el jugador?', '¿El daño se acumula?', '¿Es reversible?', '¿Afecta a un perfil joven? Sube un nivel.'],
  probabilityPrompts: ['¿Es central o un extra?', '¿Busca provocar el comportamiento?', '¿Qué tiene que pasar?', '¿Existe un freno dentro del juego?'],

  /* ---------- Etapa 04 · Ficha de estrategia ---------- */
  strategyFields: [
    { id: 'proposal',          q: '¿Cómo podemos reducir este riesgo?', placeholder: 'Modificación, limitación o contrapeso…' },
    { id: 'considerations',    q: 'Consideraciones para implementarlo' },
    { id: 'commercialEffects', q: 'Efectos comerciales o de monetización' }
  ],

  phases: [
    { n: 1, tag: 'Intencionalidad', name: 'Valores, monetización y consecuencias', tool: 'Cartas de consecuencia',
      desc: 'Seleccionen los pilares y la monetización del juego, revelen las consecuencias de cada mecánica y decidan cuán intencionadas son.' },
    { n: 2, tag: 'Situaciones', name: 'Actores y vulnerabilidades', tool: 'Radar de entorno y cartas de situación',
      desc: 'Ubiquen en un radar quiénes rodean al jugador ideal, conviertan esos vínculos en situaciones y escriban cada vulnerabilidad en una frase.' },
    { n: 3, tag: 'Prioridad', name: 'Probabilidad y gravedad', tool: 'Matriz de riesgo',
      desc: 'Ubiquen cada vulnerabilidad en una matriz de probabilidad y gravedad para decidir qué abordar primero.' },
    { n: 4, tag: 'Estrategia', name: 'Cambios, responsables y sello', tool: 'Fichas de estrategia',
      desc: 'Definan cómo reducir cada riesgo, quién lo implementa y preparen la candidatura al sello.' }
  ]
};
