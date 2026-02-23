# Kata Code Converter Web UI
AUTHOR: Cristian Dario Ardila Holguin.

## Tecnologías principales

Este proyecto está construido con las siguientes tecnologías:

- **React 18**: Librería principal para construir la interfaz de usuario.
- **TypeScript**: Tipado estático para mayor robustez y mantenibilidad.
- **React Router v6**: Enrutamiento para navegación entre páginas.
- **Redux Toolkit**: Manejo de estado global de forma eficiente y moderna.
- **Sass**: Preprocesador CSS para estilos más estructurados.
- **Jest** y **Testing Library**: Pruebas unitarias y de componentes.
- **Webpack**: Empaquetador de módulos y recursos.
- **Prettier**: Formateo automático de código.

## Estructura y funcionamiento

La aplicación permite convertir código entre diferentes lenguajes a través de una interfaz web sencilla. El flujo principal es:

1. El usuario navega entre páginas usando el menú superior (por ejemplo, Inicio y Code Converter).
2. En la página de conversión, el usuario ingresa el código fuente y selecciona el lenguaje de destino.
3. El frontend envía la solicitud al backend y muestra el resultado convertido.

### Estructura de carpetas relevante

- `src/pages/`: Páginas principales de la app (Home, Code Converter).
- `src/component/`: Componentes reutilizables (tablas, loaders, modales).
- `src/store/`: Configuración de Redux Toolkit y slices de estado.
- `src/env/`: Configuración de entornos (local, QA, producción, etc).
- `src/styles/`: Estilos globales en Sass.

## Instalación y uso

1. Instala dependencias:
	npm install
2. Ejecuta en modo desarrollo:
	npm start
3. Para construir para producción:
	npm run build
4. Para ejecutar pruebas:
	npm test


## Notas adicionales

- El formateo de código se realiza con Prettier (`npm run prettier`).
