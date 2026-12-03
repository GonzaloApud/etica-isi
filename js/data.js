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

  /* ---------- Etapa 02 · Cartas de situación ---------- */
  situations: [
    { id: 'young',          actor: 'Jugador de 13 años',               situation: 'Accede desde una cuenta familiar y no distingue con claridad moneda real y virtual.' },
    { id: 'long-session',   actor: 'Jugador en una sesión prolongada', situation: 'Lleva varias horas jugando y responde de forma automática a nuevas recompensas.' },
    { id: 'shared',         actor: 'Persona con cuenta compartida',    situation: 'Comparte progreso y métodos de pago con otro integrante de su hogar.' },
    { id: 'novice',         actor: 'Jugador sin experiencia previa',   situation: 'No reconoce convenciones del género ni entiende qué decisiones son reversibles.' },
    { id: 'anxious',        actor: 'Jugador en un momento de ansiedad', situation: 'Busca regulación emocional y encuentra presión temporal o competitiva.' },
    { id: 'limited-budget', actor: 'Jugador con presupuesto limitado', situation: 'Quiere mantenerse al nivel de su grupo, pero no puede realizar compras frecuentes.' }
  ],

  analysisQuestions: [
    { id: 'behavior',       q: '¿Qué comportamiento o consecuencia podría incentivar?' },
    { id: 'feeling',        q: '¿Qué podría sentir o interpretar el jugador?' },
    { id: 'proportional',   q: '¿Es proporcional a la recompensa o penalización?' },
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
    { n: 2, tag: 'Situaciones', name: 'Actores y vulnerabilidades', tool: 'Cartas de situación',
      desc: 'Comparen al jugador ideal con personas en situaciones reales y escriban cada vulnerabilidad en una frase.' },
    { n: 3, tag: 'Prioridad', name: 'Probabilidad y gravedad', tool: 'Matriz de riesgo',
      desc: 'Ubiquen cada vulnerabilidad en una matriz de probabilidad y gravedad para decidir qué abordar primero.' },
    { n: 4, tag: 'Estrategia', name: 'Cambios, responsables y sello', tool: 'Fichas de estrategia',
      desc: 'Definan cómo reducir cada riesgo, quién lo implementa y preparen la candidatura al sello.' }
  ]
};
