import type { Category, MaintenancePlan, MaintenanceUrgency } from '../types';

interface GenerateMaintenancePlanInput {
  category: Category;
  description: string;
  hasPhoto: boolean;
}

interface MaintenanceRecommendation {
  keywords: string[];
  title: string;
  urgency: MaintenanceUrgency;
  diagnosis: string;
  steps: string[];
  preventiveMeasure: string;
}

const recommendations: MaintenanceRecommendation[] = [
  {
    keywords: ['fuego', 'humo', 'llama', 'incendio', 'extintor', 'inflamable'],
    title: 'Control de riesgo de incendio',
    urgency: 'INMEDIATA',
    diagnosis: 'La descripción menciona señales o equipos relacionados con riesgo de incendio.',
    steps: [
      'Si hay fuego o humo activo, aléjate, avisa a las personas cercanas y contacta a emergencias.',
      'No manipules equipos calientes ni intentes controlar un incendio si no tienes capacitación.',
      'Solicita una revisión del extintor y de las fuentes de calor por personal competente.',
    ],
    preventiveMeasure: 'Mantén despejadas las salidas y revisa periódicamente extintores, alarmas y materiales combustibles.',
  },
  {
    keywords: ['electric', 'cable', 'chispa', 'enchufe', 'tomacorriente', 'toma de corriente', 'cortocircuito'],
    title: 'Revisión de instalación eléctrica',
    urgency: 'INMEDIATA',
    diagnosis: 'El texto menciona una posible condición insegura en cables, conexiones o equipos eléctricos.',
    steps: [
      'Mantén a las personas alejadas; no toques cables expuestos, enchufes dañados ni superficies mojadas.',
      'Si es seguro hacerlo, corta la energía desde el interruptor principal y deja de usar el equipo afectado.',
      'Pide una inspección y reparación a un electricista calificado antes de volver a energizar la zona.',
    ],
    preventiveMeasure: 'Evita sobrecargar tomacorrientes y reemplaza cables o conexiones deteriorados con personal calificado.',
  },
  {
    keywords: ['herramient', 'maquina', 'guarda', 'resguardo', 'taladro', 'sierra'],
    title: 'Mantenimiento seguro de herramientas y máquinas',
    urgency: 'ALTA',
    diagnosis: 'La descripción apunta a una herramienta, máquina o resguardo que requiere revisión.',
    steps: [
      'Detén el uso y señaliza el equipo hasta que se confirme que puede operarse de forma segura.',
      'Desconecta y bloquea la fuente de energía antes de limpiar o inspeccionar, según el procedimiento del lugar.',
      'Solicita a una persona competente reparar la guarda o la pieza; verifica su funcionamiento antes de reiniciar.',
    ],
    preventiveMeasure: 'Incluye una inspección visual antes de cada uso y un calendario de mantenimiento preventivo.',
  },
  {
    keywords: ['humedad', 'fuga', 'agua', 'filtracion', 'inundacion', 'goteo'],
    title: 'Control de humedad y fugas',
    urgency: 'ALTA',
    diagnosis: 'El texto menciona agua, humedad o una posible fuga que puede deteriorar el espacio y generar otros riesgos.',
    steps: [
      'Señaliza el área mojada y evita el contacto con tomas, cables o equipos eléctricos.',
      'Si puedes hacerlo sin riesgo, cierra la llave de paso y retira objetos que puedan dañarse.',
      'Localiza y repara el origen de la filtración; seca el área y verifica que no haya daños ocultos.',
    ],
    preventiveMeasure: 'Revisa periódicamente tuberías, techos y sellos; atiende las filtraciones al primer indicio.',
  },
  {
    keywords: ['caida', 'resbal', 'piso', 'escalera', 'pasamanos', 'tropiezo'],
    title: 'Prevención de caídas',
    urgency: 'ALTA',
    diagnosis: 'La descripción señala una condición del piso, escalera o circulación que podría provocar una caída.',
    steps: [
      'Advierte a otras personas y restringe el paso por el tramo peligroso.',
      'Seca derrames si es seguro, retira obstáculos y mejora la iluminación del recorrido.',
      'Repara superficies sueltas y asegura pasamanos antes de habilitar el paso normalmente.',
    ],
    preventiveMeasure: 'Mantén las rutas despejadas, usa superficies antideslizantes y verifica regularmente escaleras y pasamanos.',
  },
  {
    keywords: ['ventilacion', 'ventilador', 'extractor', 'aire viciado', 'monoxido'],
    title: 'Revisión de ventilación',
    urgency: 'MEDIA',
    diagnosis: 'El texto indica que la renovación de aire o el sistema de ventilación podría ser insuficiente.',
    steps: [
      'Ventila el espacio de forma segura y reduce temporalmente la actividad que genere humo, polvo o vapores.',
      'Revisa que rejillas y extractores no estén obstruidos; no desmontes equipos eléctricos energizados.',
      'Solicita mantenimiento del sistema si persiste el problema o hay síntomas de malestar.',
    ],
    preventiveMeasure: 'Limpia rejillas y filtros según las indicaciones del fabricante y conserva entradas de aire despejadas.',
  },
];

const categoryPlans: Record<Category, Omit<MaintenanceRecommendation, 'keywords'>> = {
  hogar: {
    title: 'Mantenimiento preventivo del hogar',
    urgency: 'PREVENTIVA',
    diagnosis: 'No se describió una falla concreta; se propone una revisión preventiva básica del hogar.',
    steps: [
      'Recorre las áreas comunes y observa conexiones, pisos, salidas y equipos de uso frecuente.',
      'Anota cualquier daño y atiende primero aquello que pueda afectar la seguridad de las personas.',
      'Consulta a personal calificado cuando la reparación implique electricidad, gas o estructura.',
    ],
    preventiveMeasure: 'Programa revisiones periódicas y mantén rutas de salida, detectores y contactos de emergencia accesibles.',
  },
  educacion: {
    title: 'Mantenimiento preventivo educativo',
    urgency: 'PREVENTIVA',
    diagnosis: 'No se indicó una falla específica; conviene revisar preventivamente aulas y espacios comunes.',
    steps: [
      'Inspecciona salidas, mobiliario, patios y equipos de emergencia antes de las actividades.',
      'Registra daños, delimita zonas inseguras y comunícalos a la persona responsable del centro.',
      'Confirma que estudiantes y personal conozcan las rutas de evacuación y el punto de encuentro.',
    ],
    preventiveMeasure: 'Usa una lista periódica de revisión y resuelve los reportes antes de volver a habilitar zonas inseguras.',
  },
  taller: {
    title: 'Mantenimiento preventivo del taller',
    urgency: 'PREVENTIVA',
    diagnosis: 'No se detalló una falla concreta; se recomienda una inspección preventiva del taller y sus equipos.',
    steps: [
      'Revisa el orden de circulación, el estado de herramientas y la disponibilidad de protección personal.',
      'Retira del servicio y señaliza cualquier equipo con daño o resguardo faltante.',
      'Registra hallazgos y solicita mantenimiento a una persona competente antes de reanudar el uso.',
    ],
    preventiveMeasure: 'Realiza inspecciones antes del uso y conserva las instrucciones y calendarios de mantenimiento visibles.',
  },
  comunidad: {
    title: 'Mantenimiento preventivo comunitario',
    urgency: 'PREVENTIVA',
    diagnosis: 'No se reportó un problema específico; se sugiere una revisión preventiva de las áreas compartidas.',
    steps: [
      'Recorre accesos, rutas peatonales, iluminación y puntos de encuentro.',
      'Señaliza peligros que requieran atención y comunícalos al responsable o comité local.',
      'Verifica que los contactos de emergencia y los acuerdos de comunicación estén actualizados.',
    ],
    preventiveMeasure: 'Acuerda revisiones comunitarias periódicas y da seguimiento a los riesgos reportados hasta su corrección.',
  },
};

const generalDescriptionPattern =
  /^(?:(?:en|del|de|el|la|un|una|para)\s+)*(?:algo esta mal|descripcion|evaluacion|falla|general|inspeccion|mantenimiento|no funciona|no se|problema|revisar|revision|riesgo|sin detalles|sin especificar|todo)(?:\s+(?:(?:en|del|de|el|la|un|una|para)\s+)?(?:hogar|casa|aula|escuela|taller|comunidad|espacio|lugar|general|por revisar|pendiente|de seguridad|esta mal))*$/;

export function generateMaintenancePlan({
  category,
  description,
  hasPhoto,
}: GenerateMaintenancePlanInput): MaintenancePlan {
  const normalizedDescription = normalize(description.trim());
  const isGeneralDescription =
    !normalizedDescription || generalDescriptionPattern.test(normalizedDescription);
  const recommendation = !isGeneralDescription
    ? recommendations.find((item) =>
        item.keywords.some((keyword) => normalizedDescription.includes(keyword)),
      )
    : undefined;
  const plan = recommendation ?? categoryPlans[category];
  const diagnosis =
    !recommendation && !isGeneralDescription
      ? 'No se identificó una palabra clave conocida en el texto. Se ofrece una guía preventiva según el entorno.'
      : plan.diagnosis;
  const evidenceNote = hasPhoto
    ? ' La foto queda como evidencia de referencia; el diagnóstico se genera localmente a partir del texto.'
    : ' No hay foto adjunta; el plan se basa únicamente en la descripción.';

  return {
    title: plan.title,
    urgency: plan.urgency,
    diagnosis: `${diagnosis}${evidenceNote}`,
    steps: [...plan.steps],
    preventiveMeasure: plan.preventiveMeasure,
  };
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:!?¿¡]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
