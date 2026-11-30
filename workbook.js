'use strict';

/*
 * Ejercicios del workbook de sesiones del coach.
 * wbScope: 'stage' → se guardan dentro de la etapa actual; 'workbook' → comunes a todas.
 * Tipos de campo extra: table (filas con columnas), photo, date, time, stage (muestra la etapa).
 * carry: al crear una entrada nueva, el campo se rellena con el valor de la última entrada.
 */
const WEEK_DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const mondayISO = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return isoOf(d); };
const firstRow = (rows, a, b) => {
  const r = (rows || [])[0];
  return r ? [r[a], r[b]].filter(Boolean).join(' → ') : '';
};

Object.assign(EX, {
  /* ---------- Mi deseo ---------- */
  'wb-deseo-pienso': {
    title: 'Qué pienso de mi deseo',
    group: 'deseo', wbScope: 'stage', icon: '⇅',
    intro: 'Toma conciencia de tu mentalidad actual. A la izquierda, todo lo negativo que piensas de tu deseo; a la derecha, cámbialo a positivo. Usa siempre la versión positiva como referencia para corregirte y mantenerte en la realidad deseada.',
    fields: [
      { k: 'filas', type: 'table', label: 'Mis pensamientos', pairs: true, minRows: 3, columns: [
        { k: 'neg', label: 'Lo negativo que pienso de mi deseo', type: 'textarea' },
        { k: 'pos', label: 'Lo que debería pensar a partir de ahora', type: 'textarea' },
      ] },
    ],
    preview: (d) => firstRow(d.filas, 'neg', 'pos'),
  },
  'wb-deseo-detallado': {
    title: 'Mi deseo detallado',
    group: 'deseo', wbScope: 'stage', icon: '✐', serif: true,
    intro: 'Escríbele una carta muy detallada a tu mejor amigo contándole cómo es tu deseo ahora que YA lo has logrado. Sé tan específico como quieras: es tu deseo final, con todas sus características. No dejes de persistir hasta que se dé exactamente así.',
    fields: [
      { k: 'carta', type: 'textarea', rows: 16, label: 'Mi carta', placeholder: 'Ya está, lo he conseguido. Te cuento cómo es…' },
    ],
  },
  'wb-enfoque': {
    title: 'Hoja de enfoque diario',
    group: 'deseo', wbScope: 'stage', icon: '◎', moment: 'noche', routine: true,
    intro: 'Recoloca tu mente donde debe estar: tu deseo principal y tus 3 afirmaciones clave. Nunca apartes la mente de tu objetivo. Detecta los pensamientos negativos del día y decide por qué los cambias.',
    fields: [
      { k: 'etapa', type: 'stage' },
      { k: 'deseo', type: 'text', label: 'Mi deseo principal', carry: true },
      { k: 'negativos', type: 'lines', rows: 4, label: 'Pensamientos negativos que detecté hoy' },
      { k: 'rectifico', type: 'textarea', rows: 4, label: 'Con qué pensamientos rectifiqué (o rectificaré la próxima vez)' },
      { k: 'accion', type: 'textarea', rows: 3, label: 'Acción alineada que hice hoy' },
    ],
    preview: (d) => d.accion || d.rectifico || d.negativos || '',
  },
  'wb-deseos': {
    title: 'Lista de deseos',
    group: 'deseo', wbScope: 'workbook', icon: '☆',
    intro: 'Apunta aquí lo que quieras manifestar o lo que se te vaya ocurriendo. Vuelve y márcalo cuando se haya cumplido.',
    fields: [
      { k: 'deseo', type: 'text', label: 'Mi deseo' },
      { k: 'detalle', type: 'textarea', rows: 3, label: 'Detalles (opcional)' },
      { k: 'estado', type: 'choice', label: 'Estado', options: ['Pendiente', '¡Cumplido!'] },
    ],
    preview: (d) => `${d.estado === '¡Cumplido!' ? '✓ Cumplido · ' : ''}${d.deseo || d.detalle || ''}`,
    summary: (list) => `${list.filter((e) => e.data?.estado === '¡Cumplido!').length} de ${list.length} cumplidos`,
  },

  /* ---------- Autoestima ---------- */
  'wb-mismo-pienso': {
    title: 'Qué pienso de mí mismo',
    group: 'autoestima', wbScope: 'workbook', icon: '⇋',
    intro: 'Toma conciencia de lo que piensas de ti. A la izquierda, todo lo negativo; a la derecha, cámbialo a positivo. Usa la versión positiva como referencia para corregirte cada vez que aparezca lo negativo.',
    fields: [
      { k: 'filas', type: 'table', label: 'Mis pensamientos', pairs: true, minRows: 3, columns: [
        { k: 'neg', label: 'Lo negativo que pienso de mí', type: 'textarea' },
        { k: 'pos', label: 'Lo que debería pensar a partir de ahora', type: 'textarea' },
      ] },
    ],
    preview: (d) => firstRow(d.filas, 'neg', 'pos'),
  },
  'wb-motivos-cualquiera': {
    title: 'Motivos por los que cualquiera me elegiría',
    group: 'autoestima', wbScope: 'workbook', icon: '❖',
    intro: 'Valórate desde todas las perspectivas. Muchas de estas cosas no las sueles tener en mente, pero te hacen una persona 10/10. Bajarás tus deseos del pedestal y te subirás tú. Tómate tu tiempo.',
    fields: [
      { k: 'fisicos', type: 'lines', rows: 4, label: 'Rasgos físicos' },
      { k: 'personalidad', type: 'lines', rows: 4, label: 'Rasgos de personalidad' },
      { k: 'habilidades', type: 'lines', rows: 4, label: 'Habilidades' },
      { k: 'logros', type: 'lines', rows: 4, label: 'Logros' },
      { k: 'superado', type: 'lines', rows: 4, label: 'Cosas que he superado' },
      { k: 'nota', type: 'note', text: 'Vuelve aquí siempre que lo necesites para recordarte que no eres «cualquier cosa». Vales más de lo que crees.' },
    ],
  },
  'wb-aporto': {
    title: '¿Qué aporto a los demás?',
    group: 'autoestima', wbScope: 'workbook', icon: '⊕',
    intro: 'Es hora de mirar hacia ti. ¿Qué aportas a tu entorno y a la gente que te rodea? ¿Qué haces por los demás? ¿Qué destaca la gente de ti? ¿Cómo los tratas? ¿Qué produces en sus vidas?',
    fields: [
      { k: 'aporto', type: 'lines', rows: 8, label: 'Lo que aporto' },
    ],
  },
  'wb-exijo': {
    title: 'Qué exijo a los demás y no me doy',
    group: 'autoestima', wbScope: 'workbook', icon: '±',
    intro: 'Escribe lo que das o exiges a los demás. Puntúa del 1 al 10 cuánto te lo das a ti mismo y decide qué cambio mental y qué acción concreta (en el 3D) harás para subir esa nota.',
    fields: [
      { k: 'filas', type: 'table', label: 'Lo que doy y exijo', minRows: 2, columns: [
        { k: 'exijo', label: 'Doy / exijo a los demás', type: 'text' },
        { k: 'nota', label: '¿Me lo doy a mí? (1-10)', type: 'number', min: 1, max: 10 },
        { k: 'cambio', label: 'Cambio mental y en el 3D para mejorar mi puntuación', type: 'textarea' },
      ] },
    ],
    preview: (d) => { const r = (d.filas || [])[0]; return r ? `${r.exijo || ''}${r.nota ? ` · ${r.nota}/10` : ''}` : ''; },
  },
  'wb-respetate': {
    title: 'Respétate',
    group: 'autoestima', wbScope: 'workbook', icon: '✿',
    intro: 'Busca una foto tuya de pequeño. Primero escribe todo lo negativo con lo que te identificas y te defines cada día: lo que piensas de ti, tus capacidades, tu físico, tus límites, tus inseguridades. Aviso: este ejercicio es duro.',
    fields: [
      { k: 'foto', type: 'photo', label: 'Mi foto de pequeño', carry: true },
      { k: 'negativo', type: 'lines', rows: 6, label: 'Todo lo negativo con lo que me defino' },
      { k: 'nota', type: 'note', text: '¿Duele? ¿Ves cómo tratas a ese niño, que eres tú? Era un ser hermoso, perfecto, capaz de todo, libre y merecedor. Y lo sigue siendo.' },
      { k: 'promesas', type: 'lines', rows: 8, label: 'Lo que le prometo a ese niño: lo que va a lograr sí o sí, sus cualidades, lo que ya ha logrado y lo que le hace increíble hoy' },
    ],
    preview: (d) => (d.promesas || d.negativo || '').split('\n')[0],
  },
  'wb-emergencia': {
    title: 'Autoconcepto de emergencia',
    group: 'autoestima', wbScope: 'workbook', icon: '✱',
    intro: '¿Un mal día? Normal. ¿Algo te salió mal? No pasa nada. ¿Tratarte mal por eso? Inaceptable. Cuando te estés pasando de la raya, ven aquí y escribe inmediatamente 10 cosas buenas de ti. Hazlo hábito.',
    fields: [
      { k: 'cosas', type: 'lines', rows: 11, target: 10, label: '10 cosas buenas de mí' },
    ],
  },

  /* ---------- Mentalidad ---------- */
  'wb-amuleto': {
    title: 'Preguntas amuleto',
    group: 'mente', wbScope: 'workbook', icon: '❂',
    intro: 'Tenlas siempre en mente. En menos de un minuto te dan una mentalidad más elevada y acciones alineadas con ella. Respóndelas mentalmente o por escrito, cuando lo necesites.',
    tipsLabel: 'Las preguntas', tipsOpen: true,
    tips: [
      '¿Qué haría y pensaría una persona segura en mi lugar?',
      '¿Qué haría y pensaría una persona exitosa en mi lugar?',
      '¿Qué haría y pensaría una persona que sabe de manifestación en mi lugar?',
      '¿Qué haría y pensaría una persona disciplinada y comprometida en mi lugar?',
    ],
    fields: [
      { k: 'pregunta', type: 'choice', label: 'La pregunta', options: ['Una persona segura', 'Una persona exitosa', 'Alguien que sabe de manifestación', 'Alguien disciplinado y comprometido'] },
      { k: 'situacion', type: 'textarea', rows: 3, label: '¿En qué situación estoy?' },
      { k: 'respuesta', type: 'textarea', rows: 5, label: '¿Qué haría y pensaría en mi lugar?' },
    ],
    preview: (d) => d.respuesta || d.situacion || '',
  },
  'wb-destructor': {
    title: 'Destructor de creencias',
    group: 'mente', wbScope: 'workbook', icon: '✕',
    intro: '¿Quieres destruir una creencia en segundos? Pregúntate si puedes argumentar con MÍNIMO 5 líneas por qué sería cierta. Si no llegas, esa creencia no sirve. Si llegas, mira qué otras creencias aparecen en tus argumentos y cámbialas también.',
    fields: [
      { k: 'creencia', type: 'textarea', rows: 2, label: 'La creencia' },
      { k: 'argumentos', type: 'lines', rows: 6, target: 5, label: '¿Por qué sería cierta? (mínimo 5 líneas)' },
      { k: 'resultado', type: 'choice', label: 'Resultado', options: ['No llego a 5: esta creencia NO SIRVE', 'Sí puedo argumentarla'] },
      { k: 'otras', type: 'lines', rows: 3, label: 'Otras creencias que aparecen en mis argumentos y voy a cambiar' },
      { k: 'nueva', type: 'textarea', rows: 2, label: 'Mi nueva creencia' },
    ],
    preview: (d) => (d.creencia && d.nueva ? `${d.creencia} → ${d.nueva}` : d.creencia || d.nueva || ''),
  },
  'wb-resignificar': {
    title: 'Resignificando lo negativo',
    group: 'mente', wbScope: 'workbook', icon: '↺',
    intro: 'No sabrías lo que es el frío sin el calor, ni la luz sin la oscuridad. Tampoco sabrías lo que quieres, mereces y aceptas sin haber vivido lo contrario. El pasado no define quién eres, pero sí quién decides dejar de ser: puede ser tu excusa o la razón por la que cambias tu vida.',
    fields: [
      { k: 'aprendi', type: 'textarea', rows: 5, label: '¿Qué aprendí de las experiencias negativas de mi pasado?' },
      { k: 'noacepto', type: 'textarea', rows: 5, label: '¿Qué comportamientos, situaciones o dinámicas ya no acepto ni voy a repetir?' },
      { k: 'compromiso', type: 'textarea', rows: 5, label: '¿Qué compromiso real hago conmigo para crear una vida completamente diferente?' },
    ],
    preview: (d) => d.compromiso || d.aprendi || '',
  },
  'wb-carta': {
    title: 'Carta de perspectiva',
    group: 'mente', wbScope: 'workbook', icon: '❝', serif: true,
    intro: '¿Das buenos consejos pero no te los aplicas? Imagina que tu situación la está viviendo un buen amigo y respóndele con un mensaje. ¿Qué consejos y qué perspectiva positiva le darías? ¿Qué faltas de respeto no le permitirías? ¿Cómo le apoyarías? Y sabiendo de manifestación, ¿qué le dirías que debería hacer y pensar ahora?',
    fields: [
      { k: 'situacion', type: 'textarea', rows: 3, label: 'Mi situación' },
      { k: 'carta', type: 'textarea', rows: 12, label: 'Mi mensaje', placeholder: 'Oye, sé que ahora mismo lo ves todo negro, pero…' },
    ],
    preview: (d) => d.carta || d.situacion || '',
  },

  /* ---------- Bienestar ---------- */
  'wb-hobbies': {
    title: 'Hobbies y autocuidado',
    group: 'bienestar', wbScope: 'workbook', icon: '❁',
    intro: 'Tener tu momento es esencial para conectar contigo y mantenerte en el presente. Anota los hobbies, rutinas y autocuidado que quieres incluir o recuperar. Bloquéalo en tu agenda: es innegociable. Mínimo 1 hora al día.',
    tips: ['Cuidado de la piel', 'Lectura', 'Series', 'Estiramientos', 'Cuidado del pelo', 'Meditación', 'Arte', 'Deporte'],
    fields: [
      { k: 'filas', type: 'table', label: 'Mis momentos', minRows: 2, columns: [
        { k: 'actividad', label: 'Hobby, rutina o autocuidado', type: 'text' },
        { k: 'minutos', label: 'Minutos al día', type: 'number', min: 0, max: 600, sum: true, goal: 60, unit: 'min' },
      ] },
    ],
    preview: (d) => {
      const rows = d.filas || [];
      const total = rows.reduce((s, r) => s + (Number(r.minutos) || 0), 0);
      return rows.length ? `${rows.map((r) => r.actividad).filter(Boolean).join(', ')} · ${total} min al día` : '';
    },
  },
  'wb-agradecimiento': {
    title: 'Agradecimiento',
    group: 'bienestar', wbScope: 'workbook', icon: '❋', moment: 'noche', routine: true,
    intro: 'Agradece cada día cosas que hoy das por hechas pero que deberías valorar más.',
    fields: [
      { k: 'gracias', type: 'lines', rows: 6, label: 'Hoy agradezco…' },
    ],
  },

  /* ---------- Metas y organización ---------- */
  'wb-metas': {
    title: 'Mis metas',
    group: 'metas', wbScope: 'workbook', icon: '◆',
    intro: 'Anota tus metas. Después crea un plan de acción para cada una de ellas.',
    fields: [
      { k: 'meta1', type: 'text', label: 'Meta 1' },
      { k: 'meta2', type: 'text', label: 'Meta 2' },
      { k: 'meta3', type: 'text', label: 'Meta 3' },
      { k: 'meta4', type: 'text', label: 'Meta 4' },
    ],
    preview: (d) => [d.meta1, d.meta2, d.meta3, d.meta4].filter(Boolean).join(' · '),
  },
  'wb-plan': {
    title: 'Plan de acción',
    group: 'metas', wbScope: 'workbook', icon: '⇢',
    intro: 'Una vez anotadas tus metas, crea un plan de acción para cada una. Las respuestas a estas preguntas te darán claridad para actuar.',
    fields: [
      { k: 'meta', type: 'text', label: 'La meta' },
      { k: 'limite', type: 'date', label: 'Fecha límite para lograrlo' },
      { k: 'dias', type: 'chips', label: '¿Qué días lo haré?', options: WEEK_DAYS },
      { k: 'hora', type: 'time', label: '¿A qué hora?' },
      { k: 'acciones', type: 'textarea', rows: 4, label: '¿Qué acciones y pensamientos debo tener para lograrlo?' },
      { k: 'actual', type: 'textarea', rows: 3, label: '¿Cuál es mi situación actual con esta meta? ¿Qué no me gusta?' },
      { k: 'pierdo', type: 'textarea', rows: 3, label: '¿Qué pierdo si no tomo acción?' },
      { k: 'gano', type: 'textarea', rows: 3, label: '¿Qué gano si me comprometo a tomar acción?' },
    ],
    preview: (d) => [d.meta, d.limite ? `hasta el ${fmtShort(d.limite)}` : '', d.dias?.length ? `${d.dias.length} días/semana` : ''].filter(Boolean).join(' · '),
  },
  'wb-semana': {
    title: 'Planificador semanal',
    group: 'metas', wbScope: 'workbook', icon: '▦',
    intro: 'Organiza tu semana día a día.',
    fields: [
      { k: 'semana', type: 'date', label: 'Semana del', default: mondayISO },
      { k: 'lunes', type: 'textarea', rows: 2, label: 'Lunes' },
      { k: 'martes', type: 'textarea', rows: 2, label: 'Martes' },
      { k: 'miercoles', type: 'textarea', rows: 2, label: 'Miércoles' },
      { k: 'jueves', type: 'textarea', rows: 2, label: 'Jueves' },
      { k: 'viernes', type: 'textarea', rows: 2, label: 'Viernes' },
      { k: 'sabado', type: 'textarea', rows: 2, label: 'Sábado' },
      { k: 'domingo', type: 'textarea', rows: 2, label: 'Domingo' },
    ],
    preview: (d) => (d.semana ? `Semana del ${fmtShort(d.semana)}` : ''),
  },
  'wb-habitos': {
    title: 'Habit tracker',
    group: 'metas', wbScope: 'workbook', icon: '▣',
    intro: 'Elige un hábito y marca cada día que lo cumplas. Crea una entrada por semana y vuelve a editarla para ir marcando los días.',
    fields: [
      { k: 'habito', type: 'text', label: 'Hábito', carry: true },
      { k: 'dias', type: 'chips', label: 'Días cumplidos esta semana', options: WEEK_DAYS },
      { k: 'reto', type: 'text', label: 'Reto del mes', carry: true },
      { k: 'recompensa', type: 'text', label: 'Recompensa', carry: true },
    ],
    preview: (d) => `${d.habito || 'Hábito'} · ${(d.dias || []).length}/7 días`,
  },
});

/* Grupos de la pestaña Workbook, en el orden del cuaderno */
const WB_GROUPS = [
  { id: 'deseo', label: 'Mi deseo', ids: ['wb-deseo-pienso', 'wb-deseo-detallado', 'wb-enfoque', 'wb-deseos'] },
  { id: 'autoestima', label: 'Autoestima', ids: ['wb-mismo-pienso', 'wb-motivos-cualquiera', 'wb-aporto', 'wb-exijo', 'wb-respetate', 'wb-emergencia'] },
  { id: 'mente', label: 'Mentalidad', ids: ['wb-amuleto', 'wb-destructor', 'wb-resignificar', 'wb-carta'] },
  { id: 'bienestar', label: 'Bienestar', ids: ['wb-hobbies', 'wb-agradecimiento'] },
  { id: 'metas', label: 'Metas y organización', ids: ['wb-metas', 'wb-plan', 'wb-semana', 'wb-habitos'] },
];
const WB_ALL = WB_GROUPS.flatMap((g) => g.ids);
const WB_STAGE = WB_ALL.filter((id) => EX[id].wbScope === 'stage');
const WB_COMMON = WB_ALL.filter((id) => EX[id].wbScope !== 'stage');
