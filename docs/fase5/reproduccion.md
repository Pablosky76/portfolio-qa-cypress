# Reproducir la fase 5

Usar Node 22, Chrome y dos copias limpias en directorios hermanos. Definir PORTFOLIO_DIR si el repositorio del sitio no se llama portfolio-3d. Cypress sigue siendo el ejecutor principal. Playwright Test 1.62.1 se usa con TypeScript para diferencias entre Chromium, Firefox y WebKit, y para recortes estáticos. No requiere instalar navegadores para ejecutar Cypress.

## Reconstruir la auditoría histórica

Desde QA `37b8dda` y la web `0e193ed`, conservar el JSON original de Mochawesome. Para repetir el cruce, usar una copia desechable del código de QA histórico e incorporar en ella únicamente `scripts/inventory.cjs` de la fase 5 y TypeScript 5.9.3. Ejecutar `node scripts/inventory.cjs ruta/al/index.json`. También admite tres JSON de tandas sin añadir el smoke. El título de LEC-02 cambió después de la medición. No mezclar con los archivos nuevos.

## Ejecución actual

```sh
npm ci
npm run test:estructura
npm run test:infra
npm run typecheck
export SITE_COMMIT=0e193ed0f6c3f4505e88cc28552ad945294355ec
npm run candidate -- smoke
npm run candidate -- full
npx playwright install --only-shell chromium firefox webkit
npm run candidate -- browsers
# Solo en macOS, con la versión de Chromium del lockfile
npm run candidate -- visual
```

En Linux, añadir `--with-deps` a la instalación cuando falten bibliotecas. El servidor escucha en bucle local con puerto asignado por el sistema. Cada etapa exige la misma versión de dist que SITE_COMMIT, una copia limpia de los archivos usados y respuesta idéntica en cada ruta antes y después. Se resuelven las URL canónicas sin extensión. Una diferencia, un resultado ausente o un proceso fallido invalida la etapa.

Conservar las carpetas qa-evidence y cypress/reports y las capturas entre ejecuciones locales antes de iniciar la siguiente, porque el reportero las reutiliza. En CI se usan espacios separados. El JSON de resultados permite distinguir aprobado, fallo, pendiente, omitido y ausente. El informe de Playwright incluye el proyecto y sus errores. Para repetir un caso, servir la candidata y ejecutar con CYPRESS_BASE_URL apuntando a su origen local. Ejemplos con el puerto 8766.

```sh
CYPRESS_BASE_URL=http://127.0.0.1:8766 npx cypress run --browser chrome --spec cypress/e2e/personaje/movimiento.cy.js
CYPRESS_BASE_URL=http://127.0.0.1:8766 npx playwright test --project=webkit
```

## Decisiones de Playwright

- Con JavaScript desactivado se comprueba la descarga del PDF, la navegación con fragmento y que el mundo no se solicita. El segundo flujo interrumpe el módulo del salón, navega fuera, vuelve y confirma la recuperación del JSON y un guardado posterior. Son dos escenarios en tres motores. WebKit automatizado no equivale a Safari en iOS.
- Seis regiones de interfaz definidas en [regions.json](../../playwright/regions.json). Candidata inicial `0e193ed`, Chromium headless shell 151.0.7922.34, revisión 1234, macOS ARM64 27.2.1, es-ES, Europe/Madrid, tema claro, DPR 1, movimiento reducido, fuentes listas y animaciones desactivadas. Las referencias se inspeccionaron antes de almacenarlas. El nombre separa plataforma y proyecto. El runner macos-15 requiere revisar posibles diferencias de fuente o sistema con el Mac de origen.
- No hay actualización automática. Ante un fallo comparar esperado, actual y diferencia en qa-evidence/pw-results. Confirmar diseño, SO, fuente y revisión del navegador antes de reemplazar solo la imagen afectada. Para una modificación aprobada localmente, usar `npx playwright test --project=visual -g V02 --update-snapshots=all` con el servidor correcto y revisar el diff en PR. Nunca regenerar en CI para hacer pasar un fallo.
- No hay trazas ni vídeo por defecto. Los fallos conservan capturas. No publicar los artefactos privados sin revisar contenido.

## CI y alcance

En la PR de infraestructura contra la rama de evidencias, el flujo público comprueba la estructura, herramientas y tipos. En main se conserva smoke y regresión en tres lotes contra el sitio público, con huella de recursos antes y después. Una huella remota sin referencia de commit no permite atribuirla automáticamente a la candidata.

El flujo privado ejecuta Node y smoke sobre el commit de QA fijado y el árbol indicado de la web. Después se separan regresión completa, navegadores y visual. El nombre de cada artefacto identifica etapa, entorno, dos commits, ejecución e intento. Cada etapa guarda las huellas, la revisión del runner y sus informes disponibles incluso si falla. Retención de 14 días. Guardar evidencia por separado para comparaciones posteriores.

Un cambio en dist requiere actualizar SITE_COMMIT y volver a generar los informes. Un cambio de batería requiere actualizar QA_REF en el flujo privado. Revisar los SHA en la PR. No usar secretos de Vercel ni probar una URL privada desde la CI pública. La preparación excluye publicación y merge.

## Comprobaciones de cierre

Con el servidor de la candidata, ejecutar por separado `npm run candidate -- chromium`, `npm run candidate -- firefox` y `npm run candidate -- webkit`. El comando levanta la copia local. Instalar antes cada motor con `npx playwright install --with-deps firefox` o su equivalente y guardar la carpeta qa-evidence de cada etapa antes de iniciar la siguiente. La opción `browsers` sigue ejecutando los tres juntos.

Cada motor debe completar ambos recorridos. La ruta profesional comprueba el perfil y la descarga en vertical y horizontal, incluido 568 × 320. La comparación visual exige las seis regiones aprobadas de macOS. Una incidencia al iniciar un navegador deja la compatibilidad pendiente. Documentar el fallo y contrastarlo en Linux sin desactivar las protecciones del sistema.

El inventario del 18 de diciembre es histórico. El plan vigente conserva 134 identificadores. AJU-06 a AJU-08, TEC-11, VIS-09 y los casos de preferencias dañadas se adaptan al selector de dos modos. La diferencia se comprueba sobre píxeles internos, dimensiones visibles, controles y persistencia. Para comparar FPS consultar el protocolo de rendimiento.

## Diagnóstico de compatibilidad

- En macOS 27, el Firefox que acompaña a Playwright 1.62.1 puede bloquearse antes de crear una página. La [incidencia 42768](https://github.com/microsoft/playwright/issues/42768) describe el acceso a la carpeta compartida del navegador. La configuración de prueba usa una carpeta temporal privada por proceso de Firefox para HOME y CFFIXED_USER_HOME. Se retira al cerrar el proceso. No requiere acceso total al disco, cambios del navegador instalado ni desactivar el sandbox. Revisar la necesidad de esta medida al actualizar la versión fijada.
- Para reproducir con las mismas fuentes del proyecto, ejecutar `npm run candidate -- firefox` en la copia de QA y revisar los dos casos de `qa-evidence/pw.json` junto a las huellas de inicio y cierre. Si falla el arranque, distinguirlo de los tiempos agotados dentro de un recorrido. No mezclar resultados de plataformas.
- Con JavaScript desactivado se consulta el estado de las fuentes de forma síncrona desde el documento. Playwright espera el estado cargado desde el proceso de pruebas antes de medir ambos accesos y el ancho.
- El recorrido de recuperación carga dos veces el mundo 3D. Conservar, recuperar y salir tienen límites de 55, 45 y 30 segundos respectivamente, con un máximo total de 120 segundos. Se mantienen los 25 segundos por apertura de controles, sin reintentos. Estos límites detectan bloqueos y no representan objetivos de respuesta del producto.

### Firefox en macOS y limpieza del perfil temporal

Un informe con dos recorridos aprobados y un error de cierre sigue siendo una ejecución fallida. Revisar tanto `stats` y `errors` de `pw.json` como el código final del proceso. Nightly es el nombre de la aplicación que incluye Playwright en macOS.

El proceso crea sus propias carpetas Documents y Downloads antes de iniciar el navegador. Si macOS impide retirar una de ellas con EACCES, se elimina únicamente la entrada de denegación de borrado de esa carpeta temporal y se repite el borrado. Se comprueba su propietario y se rechazan destinos externos. Cualquier otro fallo se propaga.

En macOS con Node 22.17 o posterior de la rama 22, ejecutar `npm run test:firefox-home` para reproducir los permisos del caso, el cierre tras un error y la protección de ficheros ajenos. Después ejecutar `npm run candidate -- firefox` y revisar ambos recorridos y el cierre. La comprobación de permisos es específica de macOS.

### Pantalla pequeña y salida del castillo

A 320 × 568, ENT-02 exige que el caso de estudio quede entero dentro de la pantalla. Playwright lo contrasta también con JavaScript desactivado. Mantener el límite de 568 px con y sin barra de desplazamiento.

En Linux se llegó al exterior de noche, pero caducó el paso de salida durante la lectura del estado. Se mantiene el límite total de 120 segundos. El último paso separa el coste del clic del de la lectura y recoge en una sola evaluación la clase del documento, el botón de salida, la ubicación visible y el guardado. Se exigen las cuatro condiciones. Revisar tiempos elevados incluso si pasan las aserciones.

En el botón Volver a la plaza, Playwright registró el clic completo y después agotó el tiempo esperando navegaciones en Chromium Linux. El manejador cambia de escena en el documento actual. Solo ese clic usa `noWaitAfter`. Comprobar la misma URL y el mismo origen temporal del documento junto con el estado del exterior. Se mantienen los límites de tiempo, el clic real sin forzar y las comprobaciones de guardado.
