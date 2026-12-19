# Resultados de validación

## Candidata local del 18/12/2026

[Auditoría previa al refuerzo de fase 5](fase5/auditoria.md). Se identificaron 134 resultados aprobados en Chrome. No se transfieren a otras versiones de web o QA.

## Regresión de Chrome del 17/12/2026

[GitHub Actions, ejecución 17](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/50035400420) sobre la web `d28055a` y QA `3b55e5f`. Los informes Mochawesome de las tres tandas acreditan 43, 46 y 45 casos aprobados. Son 134 identificadores distintos, incluidos los ocho de smoke. La [tanda 2](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/50035400420/job/154244897988) contiene MOV-08. La prueba simula una ventana móvil. Los 128 casos de noviembre son una referencia histórica. La portada de la fase 3 queda fuera de esta ejecución.

## Revisión previa a LinkedIn · 16 de noviembre de 2026

[Actions de la versión con música CC0](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43866615545): **completado correctamente**. QA `3ec7fc7`, portfolio `8e38b21`. Smoke 8/8; tandas 41/41, 44/44 y 43/43. Son 128 casos únicos, con cero fallidos y omitidos; los ocho smoke pertenecen a ese total. Registros consultados y huella inicial/final idéntica en los cuatro trabajos: `259a4452614ee51613a81ab084cbb78daa8d330ea418f833420d7ca2f60644dd`.

Además: 63/63 pruebas locales del portfolio, 5/5 de infraestructura, inventario correcto y npm audit sin vulnerabilidades conocidas. Sitio, perfil, ficha QA, PDF y enlaces públicos de evidencias accesibles. No se ha realizado escucha ni nueva revisión visual manual del WebGL. Véase [revisión y límites](presentacion/revision-2026-11-16.md).


## Sustitución del audio · 16 de noviembre de 2026

Sitio: https://portfolio-3d-9mtr.vercel.app, commit del juego `c96c25a`. Se retira del despliegue actual el MP3 basado en TimGM6mb y se sustituye por un acorde sintetizado con ondas matemáticas en el navegador, sin muestras ni grabaciones externas. Generador, licencia MIT y créditos actuales se publican en /audio/. El script y los avisos del audio retirado se ofrecen en /audio/legacy-source.zip; no se cambia retroactivamente su licencia ni se borran copias antiguas.

Verificación de producción: página sin referencia al MP3 antiguo; /audio/chronicles-of-the-archive.mp3 devuelve 404; generador, créditos, MIT y archivo de fuentes devuelven 200.

- 62/62 comprobaciones del proyecto aprobadas en local (cinco nuevas sobre audio y procedencia).
- 8/8 casos de ajustes y audio aprobados en la copia local.
- **16/16 casos aprobados contra Vercel**: ocho de ajustes y ocho smoke, 0 fallidos y 0 omitidos, 19 segundos según Cypress. AJU-05 comprueba reproducción desde blob, avance temporal, ausencia de error y pausa tras silenciar. No acredita una escucha subjetiva ni todos los dispositivos.
- Cinco comprobaciones de infraestructura e inventario de 128 IDs únicos aprobados. AJU-05 se amplía sin añadir otro ID.
- Huella inicial/final coincidente: `f39b0e269814b7561283c504e004db181491ee35986f305d1b4e2669ed41f779`. La lista incluye ahora también generador, créditos y licencia nuevos (33 recursos).

La subida de las pruebas de audio inicia una nueva ejecución de Actions contra esta publicación. La regresión completa remota se considera pendiente hasta consultar su resultado; no se atribuyen a esta versión los 128 aprobados de publicaciones anteriores.


## QA como proyecto principal · 14 de noviembre de 2026

Publicación: https://portfolio-3d-9mtr.vercel.app/proyecto. Código del portfolio: `b9b3641` (la presentación se incorporó en `131e8f1`). Código QA: `6d256a1`.

La bienvenida destaca el proyecto de testing; el juego mantiene un enlace directo, la misión lo presenta y la mochila selecciona por defecto el escudo de calidad. La ficha explica escenarios, pipeline, informes y un defecto real, con enlaces al código y al workflow. El estado enlazado corresponde a Actions; no se presenta como certificación permanente de la página.

Validación:

- Motor y comprobaciones del portfolio: **57/57 aprobados** en local.
- Smoke inicial sobre la propuesta local: **8/8 aprobados**.
- Lectura, accesibilidad y teclado de la propuesta local: **28/28 aprobados**.
- Corrección de cabecera: **12/12 casos de pantalla y otros estados aprobados** en local.
- Regresión final contra Vercel: **128/128 aprobados**, 0 fallidos y 0 omitidos, 24 archivos; **3 min 53 s** según Cypress. Una ejecución local anterior dejó de avanzar y fue interrumpida; se repitió completa en una sesión limpia, sin relajar expectativas.
- Huella inicial/final del contenido coincidente: `9363bdef7da6be238a0992415ccbe3fcca21ae203c0571e84b69acc43b6b55e7`.

La primera regresión de la presentación dio 126/128 al descubrir que la cabecera móvil interceptaba el acceso al mapa. Se corrigió el producto; MOV-05 y AXE-12 conservan las comprobaciones que detectaron el problema. Véase incidencias.md.

[Actions de la publicación corregida](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43623981562): **completado correctamente**. Registros revisados: smoke 8/8 (48 s); tanda 1, 41/41 (8 min 49 s); tanda 2, 44/44 (7 min 03 s); tanda 3, 43/43 (6 min 53 s). Los cuatro trabajos verificaron la misma huella inicial/final del sitio. Son 128 escenarios únicos; los ocho smoke forman parte de ese total.

Los cuatro artefactos están disponibles hasta el **28 de noviembre de 2026**: [smoke](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43623981562/artifacts/14125721087), [tanda 1](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43623981562/artifacts/14125083671), [tanda 2](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43623981562/artifacts/14125438434) y [tanda 3](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43623981562/artifacts/14125378502).

La ejecución anterior 43623378524 figura cancelada al ser sustituida por otra, según la política de concurrencia del workflow. Una cancelación no equivale a que todos sus casos hayan fallado.

El repositorio del portfolio incorpora quality.yml para comprobar el motor y la generación de páginas. Su estado remoto no ha podido consultarse con esta conexión. La publicación Git de Vercel y los disparadores del repositorio QA siguen siendo flujos independientes; la ficha lo explica.

Las comprobaciones automáticas no sustituyen una revisión visual manual de WebGL, dispositivos físicos, zoom real o lector de pantalla.


## Migración del destino a Vercel · 14 de noviembre de 2026

Destino: https://portfolio-3d-9mtr.vercel.app. Cypress, la herramienta de huellas y GitHub Actions apuntan a este dominio. La URL puede sustituirse mediante CYPRESS_BASE_URL.

Smoke local: **8/8 aprobados**, 0 fallidos y 0 omitidos, 7 segundos según Cypress. Inventario de 128 casos y cinco pruebas de infraestructura aprobados. Huella inicial/final coincidente: `cf0c6211a83f7fda8ab178968c618d04bbbb83ee3f45a2a1fde6f82d92e8844f`.

La subida de este cambio inicia smoke y las tres tandas en Actions contra Vercel. Su resultado completo queda pendiente; los 128 aprobados anteriores corresponden a Sites y se conservan a continuación como historial. Esta configuración no añade aún un disparador desde los despliegues del repositorio del portfolio.


## Validación ampliada · 13 de noviembre de 2026

Sitio público v18, commit de Sites `e833c91f0f39446ce584b81fd34e3a24e6d82d6d`. Batería QA integrada en `ab08f95`. Entorno local: Cypress 15.21.1, Chrome 157 sin ventana, Node 25.8.1 (Actions usa Node 22).

- Smoke: **8/8 aprobados**, 9 segundos según Cypress.
- Regresión: **128/128 aprobados**, 0 fallidos, 0 pendientes y 0 omitidos, 24 archivos, 4 min 53 s según Cypress.
- Adaptación móvil tras corregir MOV-08: **8/8 aprobados**.
- Inventario: 128 IDs únicos; conserva los 120 originales; tandas 41/44/43 sin omisiones ni duplicados.
- Infraestructura: cinco comprobaciones aprobadas.
- Huella normalizada inicial/final coincidente: `de8a09ccfd887041f4a1cb16c1e9e5df59ee7cec8f8b0f0dbdca77acbe8f551a`. Solo se normalizan los identificadores por petición de Cloudflare; véase regresion.md.

La primera regresión ampliada dio 127/128 y detectó una superposición de la mochila sobre el acceso al castillo en móvil. Se corrigió el producto, se repitió la categoría y después smoke y regresión completas. La primera herramienta de huellas también detectó diferencias debidas a identificadores variables de Cloudflare; se corrigió y añadió una comprobación específica. Los detalles se conservan en incidencias.md.

[Actions de esta integración](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43449756131): **completado correctamente**. Smoke 8/8; regresión 128/128 repartidos en tandas de 41, 44 y 43 casos. Los cuatro trabajos terminaron con éxito, incluidas las comparaciones inicial/final del sitio. La selección smoke pertenece a los 128 escenarios; no se suma como ocho casos únicos adicionales.

Informes, capturas y huellas disponibles hasta el **27 de noviembre de 2026**:

- [Smoke](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43449756131/artifacts/14049667923).
- [Tanda 1](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43449756131/artifacts/14051506996).
- [Tanda 2](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43449756131/artifacts/14052970318).
- [Tanda 3](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43449756131/artifacts/14051811305).

Informe local: `cypress/reports/html/index.html`. Evidencias locales: `qa-evidence/site-before.json` y `site-after.json`; son archivos generados excluidos de Git.

Pendientes manuales: zoom real 200/400 %, lector de pantalla, contraste sobre escena cambiante, WebGL/FPS/memoria y teléfonos físicos. El éxito de Cypress no sustituye estas revisiones.


## Reorganización en cinco áreas · 13 de noviembre de 2026

Los 22 archivos de pruebas pasan de 18 carpetas a cinco áreas: entrada, navegación, personaje, persistencia y accesibilidad. El contenido de los archivos y los 120 IDs se conserva sin cambios. Se actualizaron las rutas de los comandos y del inventario, y se añadieron comandos para ejecutar cada área.

Validación estructural: cada comando anterior selecciona los mismos casos; las tres tandas suman 40 + 40 + 40 sin duplicados ni omisiones. Los enlaces locales de la documentación apuntan a archivos existentes.

Regresión ejecutada en Chrome desde el equipo local contra el sitio publicado con `npm test`: **120 aprobados, 0 fallidos y 0 omitidos**, en 22 archivos. Duración de los casos según Cypress: **4 min 24 s**. El informe se genera en `cypress/reports/html/index.html` y está excluido de Git.

Esta comprobación corresponde a la reorganización. Las ejecuciones de Actions enlazadas a continuación son anteriores; la subida de este cambio activa una nueva ejecución. La comprobación no sustituye una revisión visual manual del render 3D.


## Última revisión · 13 de noviembre de 2026

**120 tests aprobados, 0 fallidos y 0 omitidos** en la [ejecución 43386709260](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43386709260), sobre el commit `825fa69635f9ef28440602b2eba260c3c2b8f4eb` y el sitio público versión 10.

| Tanda | Resultado | Duración de tests | Informe |
| --- | --- | --- | --- |
| 1 | 40 / 40 | 11 min 28 s | [portfolio-qa-tanda1-5](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43386709260/artifacts/14019656346) |
| 2 | 40 / 40 | 10 min 23 s | [portfolio-qa-tanda2-5](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43386709260/artifacts/14019104393) |
| 3 | 40 / 40 | 5 min 43 s | [portfolio-qa-tanda3-5](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43386709260/artifacts/14019014121) |

Las acciones oficiales actualizadas completan la instalación, ejecución y subida de los tres artefactos. Sus registros ya no muestran el aviso de retirada de Node 20. Los informes caducan el 27 de noviembre de 2026. Auditoría local de dependencias repetida el 13 de noviembre: **0 vulnerabilidades conocidas**.

La revisión visual interactiva del render 3D sigue pendiente por el permiso guardado del navegador; tampoco se declara validación en dispositivos físicos ni conformidad completa de accesibilidad. El detalle de alcance y las evidencias anteriores se conservan debajo.


## Ampliación a 120 casos · 12 de noviembre de 2026

**Validación local de la versión corregida: 120 aprobados, 0 fallidos, 0 omitidos.** Duración de las suites: 3 minutos y 31 segundos. Entorno: macOS, Node 25.8.1, Cypress 15.21.1, Chrome 157 sin interfaz; sitio servido localmente con las mismas rutas de entrada y perfil.

| Tanda | Casos | Resultado local |
| --- | ---: | --- |
| Funcionalidad del portfolio y mundo | 40 | 40 aprobados |
| Interacción, pantallas, cámara y movimiento | 40 | 40 aprobados |
| Persistencia, recuperación y accesibilidad | 40 | 40 aprobados |

Los 33 tests del motor del repositorio del sitio también terminan correctamente. No se suman al contador de 120 E2E. Las 13 auditorías de axe forman parte de esos 120 y no detectaron infracciones en los estados examinados.

`npm audit`: 0 vulnerabilidades conocidas al validar esta versión. Se actualizan Cypress y el reporte, y se fijan dependencias indirectas corregidas de Mocha; los motivos están en el README.

### Defectos encontrados y correcciones

La primera ejecución de 100 casos contra el sitio público anterior obtuvo 97 aprobados y tres auditorías fallidas. Se corrigieron en la aplicación los nombres accesibles, las regiones de información, el enlace de créditos y el mapa. El [registro de incidencias](incidencias.md) conserva la evidencia y la corrección.

En las pruebas se investigaron también fallos del entorno: Enter y Escape se reprodujeron en controles mínimos y se resolvieron con eventos nativos; se desactiva la caché durante los fallos de red simulados. La prueba de salida del castillo observa desplazamiento guardado, porque un aviso de proximidad sustituye al mensaje transitorio de ruta. La prueba de parada al cerrar un diálogo comprueba que no se reanuda una tecla anterior; el guardado periódico se pausa mientras el diálogo permanece abierto.

### Límite de verificación visual

Se inspeccionaron capturas de Cypress de la interfaz, pero la escena no quedó suficientemente representada para validar visualmente el render. Se solicitó revisión interactiva; el navegador la bloqueó por un permiso guardado, incluso después de la autorización del usuario. Queda pendiente revisar la escena dibujada, además de dispositivos físicos, lector de pantalla y rendimiento sostenido. Los resultados automáticos no sustituyen esas comprobaciones.

### Sitio público · versión 10

El sitio corregido se publicó correctamente desde el commit fuente `7b53180e99f56ae1de4c7200b8ec92a1eceabf7a`. La ejecución completa contra [producción](https://pablo-archivo-de-la-alianza.wintryapricot2.chatgpt.site) terminó con **120 aprobados, 0 fallidos y 0 omitidos**, en aproximadamente 4 minutos y 39 segundos, el 12 de noviembre de 2026. Incluye las 13 auditorías de accesibilidad. Mismo entorno local de Cypress y Chrome indicado arriba.

### GitHub Actions · comprobado el 13 de noviembre de 2026

La [ejecución 43318709467](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43318709467) terminó correctamente sobre el commit `3f311ab04e0b30baac75c414f8e5957d903d4820`: **120 aprobados, 0 fallidos y 0 omitidos**. Las tres tandas completaron también la subida de informes y capturas.

| Tanda | Resultado | Duración de tests | Informe |
| --- | --- | --- | --- |
| 1 | 40 / 40 | 11 min 32 s | [portfolio-qa-tanda1-4](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43318709467/artifacts/13989368955) |
| 2 | 40 / 40 | 7 min 31 s | [portfolio-qa-tanda2-4](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43318709467/artifacts/13989992400) |
| 3 | 40 / 40 | 8 min 4 s | [portfolio-qa-tanda3-4](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43318709467/artifacts/13990745338) |

Entorno remoto: Ubuntu, Node 22.23.4, Cypress 15.21.1 y Chrome 156/157 según el ejecutor. Los artefactos estaban disponibles al revisarlos y caducan el 26 de noviembre de 2026.

### Mantenimiento del flujo automático

Los registros mostraron un aviso de retirada de Node 20 en las acciones antiguas. Se actualizan las acciones oficiales a checkout 7.0.1, setup-node 7.1.0 y upload-artifact 7.0.2, que utilizan Node 24 para ejecutar la infraestructura. El proyecto continúa usando Node 22. No cambian los 120 escenarios ni sus expectativas. La nueva ejecución completó las tres tandas y la subida de artefactos correctamente; su resultado está registrado al principio de este documento.


## Baterías por categoría · 12 de noviembre de 2026

La reorganización conserva los 15 casos y sus comprobaciones. La ejecución local completa ha terminado con **15 correctos, 0 fallidos y 0 omitidos**, en aproximadamente 17 segundos de ejecución de las suites, y ha generado el reporte HTML por categoría.

| Categoría | Correctos / total |
| --- | ---: |
| Entrada | 3 / 3 |
| Navegación | 2 / 2 |
| Contenido | 2 / 2 |
| Documentos | 1 / 1 |
| Diseño adaptable | 2 / 2 |
| Interacciones | 5 / 5 |

Se ha comprobado también que cada comando de categoría selecciona su archivo y que `test:smoke` selecciona los cinco archivos sin 3D (10 casos), sin duplicados. Entorno local: macOS, Node.js 25.8.1, Cypress 15.15.0 y Electron 138.

La [ejecución de las seis baterías en GitHub Actions](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43266576542) terminó **correctamente** sobre el commit `974e91371726a155e31b4c75089c69592df5ef75`. El reporte y las capturas se guardaron en el artefacto `portfolio-qa-3`.

## Versión simplificada · 12 de noviembre de 2026

Tras sustituir los bucles por pasos explícitos y mover la preparación del reino a su `beforeEach`, se ha ejecutado de nuevo la batería completa en local: **15 correctos, 0 fallidos, 0 omitidos**, en aproximadamente 21 segundos de ejecución de las suites. Se ha generado un nuevo reporte HTML. Se mantiene el mismo alcance de comprobaciones.

Entorno local: macOS, Node.js 25.8.1, Cypress 15.15.0 y Electron 138.

La [ejecución de GitHub Actions de esta versión](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43265200563) también terminó **correctamente**, sobre el commit `5d40a5590d9f7398855d7aa34e281b74abde8fbc`. El reporte y las capturas están disponibles en el artefacto `portfolio-qa-2`. El apartado inferior conserva la evidencia de la primera versión.

## Ejecución local · 11 de noviembre de 2026

Resultado: **15 correctos, 0 fallidos, 0 omitidos**. Duración de las tres suites: aproximadamente 20 segundos, sin incluir arranque del navegador.

| Suite | Correctos / total |
| --- | ---: |
| Entrada | 3 / 3 |
| Perfil | 7 / 7 |
| Reino | 5 / 5 |

Entorno: macOS, Node.js 25.8.1, Cypress 15.15.0 y Electron 138 sin interfaz. Sitio público de producción, versión 9 identificada al iniciar la revisión. La versión de Node en CI es 22.

Evidencia generada: `cypress/reports/html/index.html` y capturas del perfil en móvil y escritorio. No se versionan los archivos generados.

En este entorno se instaló el navegador dentro del proyecto. Para repetir aquí:

```bash
env -u ELECTRON_RUN_AS_NODE CYPRESS_CACHE_FOLDER="$PWD/.cache/Cypress" npm test
```

En un clon nuevo, utilizar las instrucciones normales de instalación del README.

## Ajustes durante el diseño

La primera pasada obtuvo 13/15. Se corrigieron dos expectativas del test tras inspeccionar el comportamiento real:

- El alojamiento redirige `/perfil.html` a `/perfil`; el caso comprueba ahora esa ruta canónica y el contenido del perfil.
- El artículo del CV supera la altura del diálogo. Se comprueba su contenido y se desplaza hasta el encabezado antes de verificar visibilidad.

La segunda pasada completa obtuvo 15/15. Estos ajustes no requirieron cambios en el sitio. No se han desactivado casos ni ignorado errores para conseguir ese resultado.

## GitHub Actions

La [primera ejecución remota](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/43106941896) terminó **correctamente** el 11 de noviembre de 2026 a las 22:55 (Europe/Madrid), sobre el commit `48a4233dbcc1bab9519c0b6a13a8c2900c158101`. Estado comprobado el 12 de noviembre de 2026.

GitHub confirmó el éxito de la ejecución de la batería y de la subida del reporte y las capturas. El artefacto `portfolio-qa-1` está disponible en esa ejecución y tiene caducidad prevista para el 25 de noviembre de 2026 a las 22:55 (Europe/Madrid).

Esto verifica la primera ejecución en Ubuntu con Node.js 22, además de la pasada local. No supone que todas las futuras versiones del sitio estén verificadas: cada ejecución comprueba el despliegue público disponible en ese momento.


## Banda sonora CC0 · 16 de noviembre de 2026

El sitio usa ahora el MP3 local Fantasy Orchestral Theme de Joth (CC0), en lugar del generador en memoria. AJU-05 comprueba la URL del archivo, conserva las comprobaciones de reproducción, silencio y recuperación desde volumen cero. La huella incluye MP3, créditos, manifiesto y licencia. Validación de esta actualización: estructura de 128 casos y cinco pruebas de infraestructura aprobadas. No se ha ejecutado Cypress manualmente ni realizado escucha para este cambio; los resultados E2E anteriores pertenecen a sus respectivas versiones y la nueva ejecución de CI se lanzará al publicar.
