# Incidencias detectadas en el portfolio

La batería no modifica el sitio publicado. Estos hallazgos se corrigieron en la aplicación y se conservan como historial de QA. Los casos permanecen activos para detectar regresiones.

## A11Y-01 · Nombres accesibles distintos al texto visible de la plaza

- **Caso:** AXE-04.
- **Regla:** `label-content-name-mismatch` (impacto serious según axe).
- **Reproducción:** elegir reino, entrar y auditar el documento visible.
- **Observado:** axe señala la marca, el acceso al castillo, controles de sonido/salto/calidad y varias etiquetas de personajes y lugares. El nombre accesible no incluye su texto visible completo.
- **Esperado:** nombres coherentes con los textos mostrados, para permitir identificarlos también mediante voz y tecnologías de asistencia.
- **Propuesta:** revisar `aria-label`; conservar el texto visible en el nombre y marcar como decorativos los símbolos o atajos que no deban formar parte de él. No retirar nombres sin comprobar el resultado.

## A11Y-02 · Contenido de la plaza fuera de regiones semánticas

- **Caso:** AXE-04.
- **Regla:** `region` (impacto moderate).
- **Observado:** instrucciones, ubicación, etiqueta del personaje, barra de acciones y otros elementos no quedan dentro de regiones semánticas.
- **Esperado:** estructura de regiones que permita orientarse en la interfaz sin depender de su disposición visual.
- **Propuesta:** agrupar los controles y la información del mundo en regiones con nombres apropiados; validar también el recorrido con lector de pantalla.

## A11Y-03 · Enlace de créditos poco distinguible

- **Caso:** AXE-05.
- **Regla:** `link-in-text-block` (impacto serious).
- **Reproducción:** abrir los ajustes del reino y revisar el enlace de créditos.
- **Observado:** axe informa un contraste de 1,12:1 entre enlace y texto circundante, sin subrayado u otra distinción adicional.
- **Esperado:** reconocer el enlace sin depender únicamente de un cambio de color.
- **Propuesta:** añadir un subrayado persistente y comprobar los estados de foco.

## A11Y-04 · Semántica del mapa interactivo

- **Caso:** AXE-06.
- **Reglas:** `aria-prohibited-attr`, `nested-interactive`, `label-content-name-mismatch` (impacto serious).
- **Reproducción:** abrir el mapa y auditar el documento visible.
- **Observado:** el círculo de posición tiene `aria-label` sin un rol válido; el SVG con `role="img"` contiene destinos enfocables; los números visibles de los destinos no forman parte de sus nombres accesibles.
- **Esperado:** un mapa cuya semántica represente sus controles interactivos y una alternativa de navegación clara.
- **Propuesta:** decidir si el gráfico debe ser decorativo con la lista como navegación, o una región interactiva con nombres y roles válidos. Comprobar después teclado y lector de pantalla.

## Evidencia y límites

Los JSON completos de cada ejecución están en `cypress/reports/axe`, junto al reporte HTML y las capturas. Estos hallazgos no equivalen a una auditoría completa de accesibilidad. Las propuestas requieren comprobación sobre la aplicación antes de dar las incidencias por resueltas.


## Corrección y comprobación

- **A11Y-01:** texto visible conservado en nombres de controles, personajes y destinos; nombre del salto estable y estado en `aria-busy`.
- **A11Y-02:** instrucciones dentro del área principal; ubicación, personaje y acciones en regiones identificadas; acceso directo en una navegación propia. Cabecera y pie mantienen su posición semántica de primer nivel.
- **A11Y-03:** créditos con subrayado persistente.
- **A11Y-04:** mapa con `role="group"`, círculo de posición con `role="img"` y nombres de destinos que incluyen sus números visibles.

Las 13 auditorías de la versión 10 corregida pasan en local y contra el sitio público sin excluir reglas; la ejecución de GitHub Actions del 13 de noviembre también las confirma. Pendiente completar la revisión manual con lector de pantalla; no se declara conformidad WCAG completa.

## MOV-08 · mochila superpuesta al acceso al castillo

El 13 de noviembre la primera regresión ampliada terminó con 127/128 aprobados. En móvil, Cypress rechazó el clic en `#marker` porque `#inventory-action` lo cubría. No se añadió `force: true`: se corrigió el límite superior de la etiqueta del castillo para reservar espacio bajo los controles en móvil vertical. Publicado en Sites v18, commit `e833c91f0f39446ce584b81fd34e3a24e6d82d6d`. MOV-08 conserva su comprobación original y protege la corrección.

La primera comparación de huellas también falló: Cloudflare añade identificadores por petición al HTML. Se normalizan exclusivamente los valores `r`, `t` y `ray` de su script de seguridad; los demás bytes se siguen comparando. Una quinta prueba de infraestructura comprueba que un cambio de contenido continúa detectándose. Esa primera ejecución no se usa como evidencia de una versión estable.

## MOV-05 / AXE-12 · cabecera móvil sobre el mapa

Al destacar el acceso al proyecto QA, la primera regresión completa en Vercel terminó con 126/128 aprobados. Los dos casos fallaron al pulsar el mapa: las zonas vacías de la navegación y de su cabecera interceptaban el clic. Se limitó la captura de pulsaciones a los enlaces y botones de la cabecera móvil, manteniendo operativos el acceso de testing y los controles del juego. Los 12 casos de pantallas y otros estados aprobaron en la comprobación local posterior; se conserva la exigencia de interacción real, sin force ni excepciones ignoradas. La regresión final contra la publicación corregida se registra en resultados.md.

## MOV-08 · guardado voluntario en diciembre

El [15/12/2026](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/49661069993/job/152961199953) el clic en el castillo funcionaba. Al regresar a la portada faltaba «Continuar partida» porque la prueba no había solicitado guardar el progreso. La [corrección de la prueba](https://github.com/Pablosky76/portfolio-qa-cypress/commit/cf7c52fe84db474860cad729c9fa196ae0b47fd4) activó el guardado y conservó la aserción. La [repetición de la tanda 2](https://github.com/Pablosky76/portfolio-qa-cypress/actions/runs/49665476453/job/152976930783) pasó de 45 a 46 aprobados sobre los mismos 96 recursos. La regresión del 17/12 incluye la corrección.
