# Portfolio QA · Cypress

## Fase 5 · Riesgos y evidencias

El 18/12/2026 se cruzaron **134 escenarios de Cypress, 134 ejecutados y 134 aprobados** en Chrome local sobre web `0e193ed` y QA `37b8dda`. Los ocho de smoke ya están incluidos. El resultado corresponde a la revisión anterior a las nuevas aserciones. La [regresión pública del día 17](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/50035400420) pertenece a otra versión.

- [Auditoría y limitaciones](docs/fase5/auditoria.md) · [134 resultados por ID](docs/fase5/inventario.md)
- [Decisión para los 65 candidatos](docs/fase5/riesgos.md)
- [Repetir Cypress y Playwright, controlar referencias y verificar la versión](docs/fase5/reproduccion.md)
- [Medición exploratoria y protocolo de rendimiento](docs/fase5/rendimiento.md)

Cypress cubre los recorridos principales. Playwright con TypeScript se incorpora para compatibilidad entre navegadores y seis comparaciones visuales de interfaz. Las aprobaciones de la fase 5 requieren revisar sus informes específicos.

## Las tres tandas

| Tanda | Casos | Objetivo | Herramientas añadidas |
| --- | ---: | --- | --- |
| 1 | 43 | Entrada, perfil, CV, personaje, cámara, salto, castillo y ajustes | Cypress y reporte Mochawesome |
| 2 | 46 | Teclado, foco, mapa, pantallas, cámara, movimiento y contacto | Testing Library y eventos nativos con cypress-real-events |
| 3 | 45 | Visitas guardadas, errores de carga y accesibilidad | cypress-axe y axe-core |

La batería contiene 134 escenarios distintos, ocho de ellos seleccionados para smoke. Los 24 archivos se agrupan en cinco áreas. Las tandas son grupos de ejecución independientes de las carpetas. Consulta el [plan e inventario](docs/plan-de-pruebas.md) y el historial de [resultados](docs/resultados.md).

## Organización por áreas

| Carpeta | Contenido | Casos | Comando |
| --- | --- | ---: | --- |
| `entrada/` | Bienvenida, contenido profesional, CV, pantallas y contacto | 14 | `npm run test:area:entrada` |
| `navegacion/` | Menús, paneles, castillo, mapa y foco del teclado | 35 | `npm run test:area:navegacion` |
| `personaje/` | Acciones, cámara, movimiento, controles y preferencias | 40 | `npm run test:area:personaje` |
| `persistencia/` | Visitas guardadas y recuperación ante fallos | 29 | `npm run test:area:persistencia` |
| `accesibilidad/` | Auditorías automáticas con axe | 16 | `npm run test:area:accesibilidad` |

Los comandos por categoría seleccionan archivos completos. Algunos incluyen casos smoke de otras categorías al compartir archivo. `test:area:entrada` reúne toda el área de entrada.

## Ejecutar

Necesitas Node.js 22, npm y Google Chrome instalado. GitHub Actions utiliza Node 22 y Chrome del entorno de ejecución.

```bash
npm ci
npm test
npm run test:tanda1
npm run test:tanda2
npm run test:tanda3
npm run cy:open
```

`npm test` ejecuta los 134 casos. Las tandas ejecutan 43, 46 y 45, respectivamente. `npm run test:mapa`, `npm run test:persistencia` y `npm run test:accesibilidad` ejecutan categorías concretas. `test:smoke` selecciona ocho casos esenciales de perfil y reino. `test:realm` selecciona los archivos de paneles e interacciones del reino.

Para otro despliegue compatible: `CYPRESS_BASE_URL=https://tu-despliegue.example npm test`. Si ejecutas desde una aplicación basada en Electron: `env -u ELECTRON_RUN_AS_NODE npm test`.

## Leer el código

Cada `it` tiene un objetivo y un ID. La preparación está visible en el `beforeEach`; no hay comandos propios ni bucles generando casos. Se usan `visit`, `get`, `click` y `should` como base. Los escenarios con teclado, almacenamiento y fallos de red añaden comandos concretos explicados en la [guía de Cypress](docs/guia-cypress.md).

Los casos están adaptados a esta aplicación. La documentación explica los comandos; no contiene estos tests completos ni sustituye entenderlos. Las bibliotecas adicionales tienen sus propias referencias oficiales.

## Reportes y ejecución automática

Mochawesome genera `cypress/reports/html/index.html` con resultados por categoría y capturas de fallos. Los informes de axe con barreras detectadas se guardan en `cypress/reports/axe`. Los resultados generados están excluidos de Git. Cada ejecución reemplaza el HTML anterior y limpia los JSON de axe anteriores.

GitHub Actions ejecuta las tres tandas en trabajos separados y conserva reportes y capturas durante 14 días. Los fallos de accesibilidad hacen fallar la tanda correspondiente: no se silencian reglas ni se marcan casos como aprobados cuando fallan.

## Qué se simula y qué se prueba realmente

- Los recorridos normales usan el sitio publicado real.
- Las pruebas de recuperación interceptan recursos concretos para provocar errores de red o preparan almacenamiento inválido antes de cargar la página.
- Las pruebas de copia simulan permiso concedido o denegado; no modifican tu portapapeles.
- La prueba de compatibilidad simula que no existe WebGL y deja que la aplicación ejecute su render alternativo.
- `cy.press` comprueba Tab; `cy.realPress` comprueba Enter y Escape en Chrome; `trigger` envía eventos sintéticos para los manejadores del juego. No equivale a una prueba física de teclado, ratón o joystick.
- Se observa el desplazamiento mediante la posición guardada por la aplicación. No se llama a funciones internas para mover al personaje.

## Límites

La batería comprueba la interacción mediante tamaños de pantalla simulados. Las colisiones completas, la fidelidad visual de las mallas, las animaciones y el rendimiento requieren comprobaciones específicas.

Axe detecta parte de los problemas del documento HTML; no evalúa la comprensión de la escena 3D ni certifica conformidad WCAG. Quedan revisiones manuales de lector de pantalla, contraste visual sobre la escena, navegación completa, rendimiento, audio y dispositivos reales. El sitio puede cambiar independientemente de este repositorio; los fallos deben investigarse antes de modificar una expectativa.

## Mantenimiento de herramientas

Las versiones quedan fijadas en `package-lock.json`. La revisión AURA actualizó `cross-spawn`, `minimatch` y `ws` dentro de las dependencias de desarrollo. Cypress 15.21.2 corrige el fallo que interrumpía ejecuciones con varios archivos en Chrome 158 y actualiza la validación de orígenes de sus propias herramientas. Los `overrides` de `glob` y `minimatch` se limitan a Mocha. [Notas de Cypress 15.21.2](https://docs.cypress.io/app/references/changelog#15-21-2).

Para revisar herramientas: `npm audit`. Un resultado sin avisos solo describe la base de vulnerabilidades disponible en ese momento.

Los cambios de accesibilidad detectados por esta batería se registran en [incidencias](docs/incidencias.md), con su reproducción y corrección. Sirven como ejemplos concretos para explicar cómo una prueba aporta información y protege una corrección.

Las guías de entrevista explican el proyecto y los 128 escenarios del alcance anterior. [Entender y explicar el proyecto](docs/explicar-el-proyecto.md), [defensa de los 128 tests](docs/defender-todos-los-tests.md).

Las acciones oficiales de GitHub se fijan en versiones concretas: [checkout 7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1), [setup-node 7.1.0](https://github.com/actions/setup-node/releases/tag/v7.1.0) y [upload-artifact 7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2). Su entorno interno usa Node 24; los tests del proyecto siguen ejecutándose con Node 22.


## Smoke y regresión

`npm run test:smoke` selecciona ocho casos existentes en dos archivos, sin copiar sus cuerpos. `npm run test:regresion` ejecuta todos los casos, incluida esa misma selección. `npm run test:estructura` comprueba IDs únicos y la cobertura de las tandas antes de abrir Chrome. Consulta [smoke](docs/smoke.md) para el alcance y los límites.

## Validar una versión

Consulta [regresión](docs/regresion.md) antes de ejecutar y completa el [registro de validación](docs/validacion-pendiente.md) con evidencias reales. Actions compara las huellas de los recursos declarados al principio/final de cada trabajo. Una diferencia invalida la referencia de versión. `npm run test:infra` comprueba esa herramienta sin abrir el navegador ni acceder al sitio.

## Destino de las pruebas

Para validar la revisión AURA desde este repositorio, inicia `node ../portfolio-3d/scripts/serve-local.mjs` en un terminal. Sirve `portfolio-3d/dist` con las rutas y cabeceras locales del entorno de alojamiento. En otro terminal ejecuta `CYPRESS_BASE_URL=http://127.0.0.1:8766 npm run test:regresion`. También sirve un despliegue que corresponda a la misma revisión.

El destino habitual es Vercel: https://portfolio-3d-9mtr.vercel.app. Cypress y la comprobación de huellas apuntan a este dominio; GitHub Actions lo declara mediante `CYPRESS_BASE_URL`. En GitHub Actions se puede ejecutar manualmente con `site_url` para validar una versión accesible desde el runner. Smoke, las tres tandas y sus huellas usan ese mismo destino. En local se puede establecer `CYPRESS_BASE_URL` para ambos comandos. Los resultados históricos de Sites conservan su URL y versión originales.

Este cambio hace que las ejecuciones del repositorio QA comprueben Vercel; por sí solo no dispara las pruebas cuando se publica el repositorio del portfolio.
