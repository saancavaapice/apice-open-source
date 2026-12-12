# Apice Open Source

## Español

Demostración de una plataforma abierta para organizar sesiones de entrenamiento y consultar actividad deportiva. Incluye un calendario semanal, un registro de actividades completadas, totales de tiempo y distancia, y temas claro, oscuro y del sistema.

El proyecto busca reducir barreras de acceso a herramientas de planificación deportiva. La primera entrega se centra en una demo sin cuenta, adaptable a pantallas pequeñas y operable con teclado. Los datos de entrenamiento pertenecen a una semana ficticia.

### Ejecución local

Usa Node.js 24 y npm 11. Ejecuta `npm ci` y `npm run dev`. Abre la dirección que indique Vite y selecciona **Abrir demostración**.

Para verificar la versión de producción, ejecuta `npm test`, `npm run build`, `npx playwright install chromium` y `npm run test:e2e`. Ejecuta `npm run preview` para usar la compilación localmente. Puedes publicar `dist/` en un alojamiento estático tras la aprobación del lanzamiento. Las rutas con fragmento permiten recargar secciones en un subdirectorio.

React y TypeScript separan el marco de navegación, la presentación y las operaciones sobre datos de ejemplo. Vite genera archivos estáticos. El navegador guarda la preferencia de tema en almacenamiento local.

## English

An open training dashboard demo for planning sessions and reviewing sports activity. It includes a weekly calendar, completed activities, time and distance totals, and light, dark, and system themes.

The project aims to lower barriers to training planning tools. The first release focuses on an account-free demo that adapts to small screens and supports keyboard navigation. Training data represents a fictional week.

### Run locally

Use Node.js 24 and npm 11. Run `npm ci` and `npm run dev`. Open the address printed by Vite and choose **Abrir demostración**. The demo interface is in Spanish.

To verify the production build, run `npm test`, `npm run build`, `npx playwright install chromium`, and `npm run test:e2e`. Run `npm run preview` to serve the build locally. After release approval, `dist/` can be deployed to static hosting. Hash-based routes support reloading sections under a subdirectory.

React and TypeScript separate navigation, presentation, and operations on sample data. Vite generates static assets. The browser stores the theme preference in local storage.

[Contribuir / Contributing](CONTRIBUTING.md) · [Seguridad / Security](SECURITY.md) · [Hoja de ruta / Roadmap](ROADMAP.md) · [MIT](LICENSE)

[Licencias de terceros / Third-party notices](public/THIRD-PARTY-NOTICES.txt)
apice-open-source
