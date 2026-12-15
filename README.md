# RiesgoCero · MVP Pre-v1.0.0

Aplicación móvil de evaluación preventiva de riesgos para el hogar, espacios educativos, talleres y espacios comunitarios. Está construida con React Native y Expo Go, con una experiencia pensada para teléfonos y uso offline-first.

## Equipo

- **André Loja** — desarrollo y coordinación del proyecto.
- **[Nombre de la compañera]** — investigación, diseño y validación comunitaria.

> Reemplazar el texto entre corchetes por el nombre de la compañera antes de publicar.

## Problemática social

Los incidentes cotidianos en viviendas, centros educativos, talleres y espacios comunitarios pueden prevenirse si las personas identifican peligros a tiempo y saben qué acción tomar. Sin embargo, las inspecciones suelen depender de conocimientos técnicos, formatos difíciles de usar o conectividad que no siempre está disponible. RiesgoCero propone una guía móvil sencilla para observar condiciones inseguras, priorizar correcciones y facilitar conversaciones de prevención.

## Funcionalidades completadas en el MVP

- Selector de cuatro entornos: hogar, educación, taller y comunidad.
- Seis puntos evaluativos prácticos por entorno, con descripción y acción correctiva.
- Evaluación interactiva por punto: **Seguro**, **Medio** u **Crítico**.
- Medidor de riesgo reactivo que asigna 0 puntos a Seguro, 40 a Medio y 100 a Crítico, y muestra conteos y porcentaje de los puntos evaluados.
- Diagnóstico automático con niveles **BAJO**, **MODERADO** y **ALTO**.
- Lista de acciones priorizada: P1 para puntos críticos y P2 para observaciones.
- Evidencia opcional mediante cámara, galería o imagen Demo incluida en el paquete.
- Asesor de mantenimiento offline: normaliza descripciones libres, reconoce grupos de riesgos y combina recomendaciones sin duplicados; genera diagnósticos contextuales para textos no reconocidos y permite anexar los planes al resumen técnico.
- Historial interactivo de sesión con fecha y hora local, entorno, riesgo, resumen del checklist, evidencia y planes anexados; permite expandir detalles y eliminar registros individualmente o limpiar la sesión con confirmación.
- Reinicio de una evaluación sin perder las inspecciones guardadas en el historial de sesión.
- Interfaz en español y diseñada con `StyleSheet`, `react-native-safe-area-context`, `expo-image-picker` y `@expo/vector-icons`.
- Sin servicios remotos ni cuenta obligatoria: la evaluación funciona sin conexión.

El asesor reconoce palabras clave de la descripción y usa una guía preventiva por categoría cuando no hay detalles suficientes. La foto se conserva como evidencia visual, pero no se interpreta automáticamente.

### Cálculo del medidor

El porcentaje se calcula como la suma de puntos de riesgo dividida por la cantidad de ítems evaluados, redondeada al entero más cercano. Los ítems aún sin evaluar no se cuentan en el denominador. Los rangos son:

- **BAJO:** 0–30%
- **MODERADO:** 31–60%
- **ALTO:** 61–100%

El diagnóstico es orientativo y no reemplaza una inspección profesional ni los protocolos locales de emergencia.

## Requisitos

- Node.js compatible con el SDK de Expo del proyecto.
- Expo Go compatible con Expo SDK 58 para abrirlo en un dispositivo.

## Ejecutar en desarrollo

```bash
npm install
npx expo start
```

Escanea el código QR con Expo Go. Las opciones de cámara y galería requieren conceder permisos al sistema; el botón Demo no necesita conectividad ni permisos.

## Hoja de ruta hacia v1.0.0

- **Persistencia local:** conservar historial y borradores después de cerrar la aplicación, con gestión de datos y privacidad clara.
- **Inspecciones completas:** añadir identificación del lugar, notas, más de una foto y edición de registros.
- **Accesibilidad y validación:** probar contraste, lectores de pantalla, tamaños de texto y comprensión de los criterios con usuarios de los cuatro entornos.
- **Contenido revisado:** validar las listas y recomendaciones con profesionales de seguridad y protocolos locales.
- **Reportes:** generar una ficha compartible o exportable de hallazgos y acciones.
- **Calidad y publicación:** pruebas de componentes y flujos, revisión en dispositivos iOS y Android, y configuración de builds de producción.
