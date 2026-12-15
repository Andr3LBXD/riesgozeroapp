import type { Category, MaintenancePlan, MaintenanceUrgency } from '../types';

interface GenerateMaintenancePlanInput {
  category: Category;
  description: string;
  hasPhoto: boolean;
}

interface RiskGroup {
  name: string;
  keywords: string[];
  urgency: MaintenanceUrgency;
  diagnosis: string;
  steps: string[];
  preventiveMeasure: string;
}

const riskGroups: RiskGroup[] = [
  {
    name: 'electricidad',
    keywords: [
      'electric*',
      'cable*',
      'chispa*',
      'enchufe*',
      'tomacorriente*',
      'extension*',
      'regleta*',
      'multitoma*',
      'corriente',
      'cortocircuit*',
      'sobrecarg*',
      'breaker*',
      'fusible*',
      'toma de corriente',
    ],
    urgency: 'INMEDIATA',
    diagnosis: 'El texto menciona cables, conexiones, extensiones u otros elementos eléctricos que conviene revisar.',
    steps: [
      'Mantén a las personas alejadas; no toques cables expuestos, enchufes dañados ni superficies mojadas.',
      'Deja de usar el elemento afectado; corta la energía desde el interruptor solo si es seguro hacerlo.',
      'Solicita revisión de un electricista calificado antes de reconectar o reutilizar el equipo.',
    ],
    preventiveMeasure: 'Evita sobrecargar tomas y extensiones; reemplaza cables deteriorados con ayuda calificada.',
  },
  {
    name: 'agua y humedad',
    keywords: [
      'agua*',
      'humed*',
      'fuga*',
      'filtr*',
      'tuber*',
      'tubo*',
      'gotera*',
      'goteo*',
      'charco*',
      'inund*',
      'moho*',
      'derrame*',
    ],
    urgency: 'ALTA',
    diagnosis: 'La descripción apunta a agua, humedad o una posible fuga que puede dañar el espacio y generar otros riesgos.',
    steps: [
      'Señaliza el área mojada y evita el contacto con tomas, cables o equipos eléctricos.',
      'Si no hay riesgo, cierra la llave de paso y protege los objetos que puedan dañarse.',
      'Localiza el origen y coordina la reparación; seca y vuelve a revisar el área.',
    ],
    preventiveMeasure: 'Inspecciona tuberías, techos y sellos; atiende las filtraciones al primer indicio.',
  },
  {
    name: 'caídas y circulación',
    keywords: [
      'caida*',
      'resbal*',
      'piso*',
      'suelo*',
      'escalera*',
      'escalon*',
      'pasamanos*',
      'tropiez*',
      'alfombra*',
      'desnivel*',
      'pasillo*',
    ],
    urgency: 'ALTA',
    diagnosis: 'El texto señala una posible condición insegura en pisos, escaleras o zonas de circulación.',
    steps: [
      'Advierte a otras personas y restringe temporalmente el paso por el tramo peligroso.',
      'Retira obstáculos o seca derrames si es seguro; mejora la iluminación del recorrido.',
      'Repara superficies sueltas y asegura pasamanos antes de habilitar el paso normalmente.',
    ],
    preventiveMeasure: 'Mantén las rutas despejadas y verifica regularmente pisos, escaleras y pasamanos.',
  },
  {
    name: 'incendio',
    keywords: [
      'fuego*',
      'humo*',
      'llama*',
      'incend*',
      'extintor*',
      'inflam*',
      'quemad*',
      'ceniza*',
    ],
    urgency: 'INMEDIATA',
    diagnosis: 'La descripción menciona fuego, humo o elementos relacionados con la prevención de incendios.',
    steps: [
      'Si hay fuego o humo activo, aléjate, alerta a las personas cercanas y contacta a emergencias.',
      'No manipules equipos calientes ni intentes controlar un incendio si no tienes capacitación.',
      'Una vez que no haya peligro inmediato, solicita la revisión de extintores y fuentes de calor.',
    ],
    preventiveMeasure: 'Mantén despejadas las salidas y revisa alarmas, extintores y almacenamiento de materiales combustibles.',
  },
  {
    name: 'gas',
    keywords: [
      'gas',
      'cilindro*',
      'bombona*',
      'regulador*',
      'hornilla*',
      'quemador*',
      'gasolina*',
      'fuga de gas',
      'olor a gas',
      'escape de gas',
      'tanque de gas',
    ],
    urgency: 'ALTA',
    diagnosis: 'El texto menciona gas, cilindros o conexiones que requieren una comprobación cuidadosa.',
    steps: [
      'Si percibes olor a gas, no enciendas llamas ni interruptores; aléjate y ventila solo si puedes hacerlo sin riesgo.',
      'Cierra la válvula únicamente si es accesible y seguro; contacta al proveedor o a personal autorizado.',
      'No reutilices el equipo hasta que se compruebe y repare la conexión.',
    ],
    preventiveMeasure: 'Revisa mangueras, válvulas y reguladores periódicamente con personal autorizado y mantén ventilada la zona.',
  },
  {
    name: 'ventilación',
    keywords: [
      'ventilacion*',
      'ventilador*',
      'extractor*',
      'monoxido*',
      'viciado*',
      'encerrad*',
      'sin aire',
      'poco aire',
    ],
    urgency: 'ALTA',
    diagnosis: 'La descripción sugiere que la renovación del aire o el sistema de ventilación podría ser insuficiente.',
    steps: [
      'Aléjate de humo o vapores y ventila el espacio solo si hacerlo es seguro.',
      'Revisa visualmente que rejillas y extractores no estén obstruidos; no desmontes equipos energizados.',
      'Si hay mareo, dolor de cabeza o dificultad para respirar, sal del lugar y busca ayuda de emergencia.',
    ],
    preventiveMeasure: 'Limpia rejillas y filtros según indicaciones del fabricante y conserva entradas de aire despejadas.',
  },
  {
    name: 'máquinas y herramientas',
    keywords: [
      'maquina*',
      'maquinaria',
      'herramienta*',
      'guarda*',
      'resguardo*',
      'taladro*',
      'sierra*',
      'prensa*',
      'cortadora*',
      'vibracion*',
      'motor*',
      'equipo industrial',
    ],
    urgency: 'ALTA',
    diagnosis: 'La descripción apunta a una máquina, herramienta o resguardo que requiere una revisión.',
    steps: [
      'Detén el uso y señaliza el equipo hasta confirmar que puede operarse de forma segura.',
      'Desconecta y bloquea la energía antes de inspeccionar, siguiendo el procedimiento del lugar.',
      'Solicita la reparación a una persona competente y comprueba los resguardos antes de reiniciar.',
    ],
    preventiveMeasure: 'Realiza una inspección visual antes de cada uso y cumple el calendario de mantenimiento preventivo.',
  },
  {
    name: 'orden y limpieza',
    keywords: [
      'orden',
      'desorden*',
      'obstaculo*',
      'estorbo*',
      'caja*',
      'tirad*',
      'regad*',
      'basura*',
      'acumulacion*',
      'despejad*',
      'despejar*',
    ],
    urgency: 'MEDIA',
    diagnosis: 'El texto sugiere que el orden o la limpieza podrían estar afectando el uso seguro del espacio.',
    steps: [
      'Delimita cualquier obstrucción que pueda provocar tropiezos o impedir una salida.',
      'Guarda herramientas y materiales en lugares estables; retira residuos usando protección adecuada.',
      'Verifica que los pasillos, accesos y equipos de emergencia queden libres.',
    ],
    preventiveMeasure: 'Asigna lugares de almacenamiento y realiza una revisión breve de orden al terminar cada actividad.',
  },
  {
    name: 'iluminación',
    keywords: [
      'iluminacion*',
      'luz',
      'luces',
      'lampara*',
      'foco*',
      'oscuro*',
      'sombra*',
      'luminaria*',
      'alumbrado*',
      'bombillo*',
    ],
    urgency: 'MEDIA',
    diagnosis: 'La descripción indica que la iluminación podría dificultar el uso seguro o la visibilidad del área.',
    steps: [
      'Evita tareas de precisión y advierte a otras personas mientras el área tenga poca visibilidad.',
      'Revisa desde una posición segura si una lámpara está apagada, obstruida o dañada.',
      'Solicita el cambio o mantenimiento; no intervengas luminarias energizadas.',
    ],
    preventiveMeasure: 'Incluye luminarias y alumbrado exterior en las revisiones periódicas del espacio.',
  },
  {
    name: 'señalización',
    keywords: [
      'senal*',
      'letrero*',
      'cartel*',
      'senaletica*',
      'salida*',
      'evacuacion*',
      'aviso*',
      'marcacion*',
    ],
    urgency: 'MEDIA',
    diagnosis: 'El texto menciona señalización, avisos o rutas que podrían no ser visibles o suficientes.',
    steps: [
      'Identifica la información necesaria para reconocer peligros, salidas y equipos de emergencia.',
      'Coloca una señal provisional clara si falta una indicación importante.',
      'Solicita señalización durable, visible y adecuada para las condiciones del lugar.',
    ],
    preventiveMeasure: 'Comprueba que señales y rutas se vean con claridad y no queden ocultas por objetos o mobiliario.',
  },
];

const categoryPlans: Record<Category, Omit<MaintenancePlan, 'diagnosis'> & { diagnosis: string }> = {
  hogar: {
    title: 'Mantenimiento preventivo del hogar',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se propone una revisión preventiva básica de las áreas comunes del hogar.',
    steps: [
      'Observa conexiones, pisos, salidas y equipos desde una distancia segura.',
      'Señaliza y contiene de forma temporal cualquier condición que pueda empeorar.',
      'Anota el hallazgo y consulta a personal calificado si requiere reparación.',
    ],
    preventiveMeasure: 'Programa revisiones periódicas y mantén rutas de salida y contactos de emergencia accesibles.',
  },
  educacion: {
    title: 'Mantenimiento preventivo educativo',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se propone revisar preventivamente aulas, patios y espacios comunes.',
    steps: [
      'Observa salidas, mobiliario, patios y equipos antes de iniciar las actividades.',
      'Delimita y comunica cualquier área que no deba usarse hasta revisarla.',
      'Registra el hallazgo y coordina su atención con la persona responsable del centro.',
    ],
    preventiveMeasure: 'Usa una lista periódica de revisión y comunica rutas de evacuación y puntos de encuentro.',
  },
  taller: {
    title: 'Mantenimiento preventivo del taller',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se recomienda una inspección preventiva del taller y de sus equipos.',
    steps: [
      'Revisa visualmente el orden, las herramientas y los equipos antes de usarlos.',
      'Retira del servicio y señaliza cualquier elemento dañado o con protección faltante.',
      'Registra el hallazgo y solicita mantenimiento a una persona competente.',
    ],
    preventiveMeasure: 'Realiza inspecciones antes del uso y conserva las instrucciones de mantenimiento visibles.',
  },
  comunidad: {
    title: 'Mantenimiento preventivo comunitario',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se recomienda una revisión preventiva de las áreas compartidas y sus accesos.',
    steps: [
      'Observa accesos, rutas peatonales, iluminación y puntos de encuentro.',
      'Señaliza temporalmente peligros y comunícalos al responsable o comité local.',
      'Registra lo observado y coordina el seguimiento hasta su corrección.',
    ],
    preventiveMeasure: 'Acuerda revisiones comunitarias periódicas y mantén actualizados los contactos de emergencia.',
  },
};

const locationLabels: Record<Category, string> = {
  hogar: 'el hogar',
  educacion: 'el entorno educativo',
  taller: 'el taller',
  comunidad: 'el espacio comunitario',
};

const stopWords = new Set([
  'a', 'al', 'algo', 'algun', 'alguna', 'algunos', 'algunas', 'como', 'con', 'cual',
  'de', 'del', 'desde', 'el', 'ella', 'en', 'es', 'esta', 'este', 'esto', 'hay',
  'la', 'las', 'lo', 'los', 'me', 'mi', 'muy', 'no', 'o', 'para', 'pero', 'por',
  'que', 'se', 'si', 'sin', 'sobre', 'su', 'sus', 'un', 'una', 'unas', 'uno', 'unos',
  'y', 'ya', 'ayuda', 'ayudame', 'atencion', 'general', 'inspeccion', 'mantenimiento',
  'necesito', 'problema', 'revisar', 'revision', 'riesgo', 'seguridad', 'tengo',
]);

const generalWords = new Set([
  'aula', 'bien', 'casa', 'colegio', 'comunidad', 'escuela', 'general', 'hogar',
  'lugar', 'normal', 'nada', 'ok', 'revisar', 'revision', 'taller', 'todo', 'vivienda',
]);

const urgencyRank: Record<MaintenanceUrgency, number> = {
  PREVENTIVA: 0,
  MEDIA: 1,
  ALTA: 2,
  INMEDIATA: 3,
};

export function generateMaintenancePlan({
  category,
  description,
  hasPhoto,
}: GenerateMaintenancePlanInput): MaintenancePlan {
  const normalizedDescription = normalize(description);
  const relevantWords = extractRelevantWords(normalizedDescription);
  const isGeneralDescription =
    relevantWords.length === 0 || relevantWords.every((word) => generalWords.has(word));
  const matchedGroups = isGeneralDescription
    ? []
    : riskGroups.filter((group) =>
        group.keywords.some((keyword) =>
          matchesKeyword(keyword, normalizedDescription, relevantWords),
        ),
      );

  const plan = matchedGroups.length > 0
    ? combineRiskGroups(matchedGroups, normalizedDescription)
    : isGeneralDescription
      ? categoryPlans[category]
      : createContextualPlan(category, description, relevantWords);

  const evidenceNote = hasPhoto
    ? ' La foto queda como evidencia de referencia; el diagnóstico se genera localmente a partir del texto.'
    : ' No hay foto adjunta; el plan se basa únicamente en la descripción.';

  return {
    ...plan,
    diagnosis: `${plan.diagnosis}${evidenceNote}`,
    steps: [...plan.steps],
  };
}

function combineRiskGroups(groups: RiskGroup[], normalizedDescription: string): MaintenancePlan {
  const titles = groups.map((group) => group.name);
  const title =
    groups.length === 1
      ? groups[0].name.charAt(0).toUpperCase() + groups[0].name.slice(1)
      : `Plan combinado: ${titles.slice(0, 2).join(' + ')}${titles.length > 2 ? ` + ${titles.length - 2} más` : ''}`;
  const gasEmergencyPattern = /(?:olor(?: fuerte)? a gas|huele a gas|fuga de gas|escape de gas)/;
  const urgency = gasEmergencyPattern.test(normalizedDescription)
    ? 'INMEDIATA'
    : groups.reduce(
        (highest, group) =>
          urgencyRank[group.urgency] > urgencyRank[highest] ? group.urgency : highest,
        'PREVENTIVA' as MaintenanceUrgency,
      );

  return {
    title,
    urgency,
    diagnosis: groups.map((group) => group.diagnosis).join(' '),
    steps: unique(groups.flatMap((group) => group.steps)),
    preventiveMeasure: unique(groups.map((group) => group.preventiveMeasure)).join(' '),
  };
}

function createContextualPlan(
  category: Category,
  description: string,
  relevantWords: string[],
): MaintenancePlan {
  const excerpt = description
    .trim()
    .replace(/[!?.,;:]{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .slice(0, 120);
  const terms = relevantWords.slice(0, 5).join(', ');

  return {
    title: `Revisión general para ${locationLabels[category]}`,
    urgency: 'MEDIA',
    diagnosis: `Sobre lo descrito («${excerpt}»),${terms ? ` presta atención a ${terms} y cómo afectan el uso del espacio.` : ' revisa con cuidado el área y su uso.'} Empieza con una comprobación visual segura en ${locationLabels[category]}.`,
    steps: [
      'Observa el área y los elementos mencionados desde una distancia segura; no desmontes ni manipules fuentes de energía.',
      'Si notas una condición inestable o que pueda empeorar, limita el acceso y comunícalo a las personas responsables.',
      'Registra cuándo y dónde ocurre; pide una revisión profesional si persiste, empeora o requiere reparación.',
    ],
    preventiveMeasure: categoryPlans[category].preventiveMeasure,
  };
}

function extractRelevantWords(normalizedText: string) {
  return normalizedText
    .split(' ')
    .filter((word) => word.length > 1 && !stopWords.has(word));
}

function matchesKeyword(keyword: string, normalizedText: string, relevantWords: string[]) {
  const isPrefix = keyword.endsWith('*');
  const normalizedKeyword = normalize(isPrefix ? keyword.slice(0, -1) : keyword);
  if (normalizedKeyword.includes(' ')) {
    return ` ${normalizedText} `.includes(` ${normalizedKeyword} `);
  }

  if (isPrefix) {
    return relevantWords.some((word) => word.startsWith(normalizedKeyword));
  }

  return relevantWords.includes(normalizedKeyword);
}

function unique(values: string[]) {
  const seen = new Set<string>();
  return values.filter((value) => {
    const key = normalize(value);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
