# Registro de tareas — DIRI, sesión 01

Práctica AC 1.6. Refactorización del componente de clase original de Moodle en tres componentes funcionales con React y TypeScript.

## Ejecución

Con Node.js 22 y npm, ejecutar `npm install`, `npm run dev` y `npm run build` desde este directorio.

## Componentes

`App` carga `TaskLogging`, que integra `Header` y `Content`. Se conservan las tareas, horarios y avatares originales. El buscador es visual; no se implementa filtrado en esta sesión. Los estilos CSS se han creado para esta entrega, ya que no se proporcionó una hoja de estilos original. Las rutas de imágenes usan BASE_URL para permitir despliegues en subdirectorios.
