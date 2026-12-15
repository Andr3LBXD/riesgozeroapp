import type { Category, ChecklistItem } from '../types';

export type ChecklistDefinition = Omit<ChecklistItem, 'status'>;

export const categoryLabels: Record<Category, string> = {
  hogar: 'Hogar',
  educacion: 'Educación',
  taller: 'Taller',
  comunidad: 'Comunidad',
};

export const checklists: Record<Category, ChecklistDefinition[]> = {
  hogar: [
    {
      id: 'hogar-electricidad',
      title: 'Instalación eléctrica',
      description: 'Cables, tomas y enchufes se ven íntegros, sin chispas ni sobrecargas.',
      correctiveAction: 'Desconecta equipos dañados y solicita revisión de un electricista calificado.',
    },
    {
      id: 'hogar-gas',
      title: 'Cocina y conexiones de gas',
      description: 'La manguera y las conexiones están firmes, sin olor ni fugas perceptibles.',
      correctiveAction: 'Cierra la válvula, ventila sin accionar interruptores y contacta a un técnico.',
    },
    {
      id: 'hogar-salidas',
      title: 'Rutas de salida',
      description: 'Puertas, pasillos y escaleras permanecen libres y se pueden abrir fácilmente.',
      correctiveAction: 'Retira obstáculos y mantén una ruta de salida despejada y conocida por todos.',
    },
    {
      id: 'hogar-incendio',
      title: 'Prevención de incendios',
      description: 'Hay detector de humo funcional y los materiales combustibles están lejos del calor.',
      correctiveAction: 'Instala o prueba el detector y aleja telas, papel y líquidos inflamables.',
    },
    {
      id: 'hogar-caidas',
      title: 'Pisos y escaleras',
      description: 'Las superficies están secas, iluminadas y cuentan con pasamanos firme.',
      correctiveAction: 'Seca derrames, mejora la iluminación y repara o asegura el pasamanos.',
    },
    {
      id: 'hogar-botiquin',
      title: 'Botiquín y emergencias',
      description: 'El botiquín es accesible y los teléfonos de emergencia están visibles.',
      correctiveAction: 'Repón insumos vencidos y coloca los números de emergencia en un lugar visible.',
    },
  ],
  educacion: [
    {
      id: 'educacion-salidas',
      title: 'Salidas y evacuación',
      description: 'Puertas de salida y pasillos están señalizados y libres de obstáculos.',
      correctiveAction: 'Despeja las rutas, repón señales y comunica el punto de encuentro.',
    },
    {
      id: 'educacion-extintores',
      title: 'Extintores y alarmas',
      description: 'Los extintores son visibles, accesibles y las alarmas no están bloqueadas.',
      correctiveAction: 'Libera el acceso y solicita mantenimiento o recarga al responsable del centro.',
    },
    {
      id: 'educacion-mobiliario',
      title: 'Mobiliario del aula',
      description: 'Mesas, sillas y estantes están estables, sin bordes o piezas peligrosas.',
      correctiveAction: 'Retira muebles inestables del uso y repara o ancla estantes altos.',
    },
    {
      id: 'educacion-electricidad',
      title: 'Seguridad eléctrica',
      description: 'Cables y tomacorrientes no están expuestos ni sobrecargados.',
      correctiveAction: 'Desconecta la zona afectada y pide revisión al personal de mantenimiento.',
    },
    {
      id: 'educacion-patio',
      title: 'Patio y zonas de juego',
      description: 'El área está libre de objetos punzantes y los juegos no tienen daños visibles.',
      correctiveAction: 'Aísla el área y retira objetos; reporta juegos dañados para su reparación.',
    },
    {
      id: 'educacion-higiene',
      title: 'Higiene y primeros auxilios',
      description: 'Baños y lavamanos están utilizables y el botiquín está identificado y abastecido.',
      correctiveAction: 'Reporta fallas de agua o limpieza y repón el material de primeros auxilios.',
    },
  ],
  taller: [
    {
      id: 'taller-epp',
      title: 'Equipo de protección personal',
      description: 'El equipo disponible corresponde a la tarea y está en buen estado.',
      correctiveAction: 'Detén la tarea hasta disponer de protección adecuada, íntegra y bien ajustada.',
    },
    {
      id: 'taller-maquinas',
      title: 'Máquinas y resguardos',
      description: 'Las máquinas tienen guardas instaladas y no muestran daños evidentes.',
      correctiveAction: 'Apaga y etiqueta el equipo inseguro; solicita inspección antes de volver a usarlo.',
    },
    {
      id: 'taller-orden',
      title: 'Orden y circulación',
      description: 'Herramientas, materiales y cables no invaden las zonas de paso.',
      correctiveAction: 'Organiza herramientas y materiales en zonas designadas y despeja los pasillos.',
    },
    {
      id: 'taller-quimicos',
      title: 'Sustancias y ventilación',
      description: 'Los productos están rotulados, cerrados y se usan en un espacio ventilado.',
      correctiveAction: 'Aísla recipientes sin etiqueta y sigue la ficha de seguridad del producto.',
    },
    {
      id: 'taller-incendio',
      title: 'Riesgo de incendio',
      description: 'Materiales inflamables están lejos de chispas y el extintor es accesible.',
      correctiveAction: 'Retira combustibles de la zona caliente y despeja el acceso al extintor.',
    },
    {
      id: 'taller-energia',
      title: 'Bloqueo de energía',
      description: 'Hay un procedimiento visible para desconectar equipos antes de intervenirlos.',
      correctiveAction: 'Desenergiza y bloquea la máquina antes de limpiar, ajustar o reparar.',
    },
  ],
  comunidad: [
    {
      id: 'comunidad-vias',
      title: 'Vías y espacios comunes',
      description: 'Los caminos peatonales están despejados, iluminados y sin daños evidentes.',
      correctiveAction: 'Señaliza el tramo peligroso y reporta obstrucciones o daños al responsable local.',
    },
    {
      id: 'comunidad-alumbrado',
      title: 'Alumbrado y visibilidad',
      description: 'Los accesos y zonas de encuentro tienen iluminación funcional.',
      correctiveAction: 'Reporta luminarias apagadas y prioriza los cruces y rutas de evacuación.',
    },
    {
      id: 'comunidad-extintor',
      title: 'Equipos de emergencia',
      description: 'Los extintores o gabinetes están señalizados y no tienen el acceso bloqueado.',
      correctiveAction: 'Despeja el acceso y coordina la revisión periódica con el comité responsable.',
    },
    {
      id: 'comunidad-riesgos',
      title: 'Riesgos ambientales',
      description: 'No hay cables caídos, fugas, acumulación de agua u otros peligros sin señalizar.',
      correctiveAction: 'Mantén distancia, advierte a otras personas y comunica el riesgo a emergencias o servicios.',
    },
    {
      id: 'comunidad-reunion',
      title: 'Punto de encuentro',
      description: 'Existe un lugar seguro conocido para reunirse durante una emergencia.',
      correctiveAction: 'Acuerda un punto visible y seguro, y compártelo con vecinos y participantes.',
    },
    {
      id: 'comunidad-contactos',
      title: 'Comunicación y apoyo',
      description: 'Los contactos de emergencia y responsables comunitarios están actualizados.',
      correctiveAction: 'Actualiza la lista de contactos y define quién comunica alertas y solicita ayuda.',
    },
  ],
};
