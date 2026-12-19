# Auditoría de Cypress · 18 de diciembre de 2026

**134 documentados, 134 definidos, 134 ejecutados, 134 aprobados.** Cero fallos, omitidos, pendientes o reintentos. Es el resultado de la candidata anterior al refuerzo de aserciones. No acredita la batería modificada ni el dominio de producción.

Se cruzaron las filas del plan, el árbol de sintaxis de los 24 archivos y los registros de Mochawesome por identificador, archivo y título. [Inventario individual](inventario.md) · [Metadatos y SHA-256](origen.json). Chrome 159 sin ventana, Cypress 15.21.2 y Node 22.17.0 en macOS ARM64. Web `0e193ed`, QA `37b8dda`. Duración de las especificaciones según Cypress, 4 min. Intervalo completo de Mochawesome, 264,973 s.

- Entrada 14, navegación 35, personaje 40, persistencia 29 y accesibilidad 16.
- Los lotes 43 + 46 + 45 cubren cada archivo una vez. Smoke repite ocho del primer lote para detectar bloqueos pronto. Sumarlo de nuevo inflaría el total a 142.
- La huella anterior y posterior era idéntica. Los 100 recursos coinciden byte a byte con la copia de la candidata. El muestreo anterior dejaba fuera cinco archivos del modelo de castillo. La comprobación de candidata ahora recorre los 105 archivos de dist.
- Las fichas de estudio de noviembre conservaban 128 casos. La referencia vigente es el [plan](../plan-de-pruebas.md). PRV-01 y PRV-02 usaban paráfrasis. LEC-02 también comprobaba 320 px y ampliación al 200 %, aunque el título solo mencionaba 390. Se alinearon las tres descripciones.

## Riesgos y acciones

| Casos | Hallazgo | Decisión |
|---|---|---|
| INP-06 | Podía pasar con el fallo de foco de la fase 4. La prueba liberaba el mando antes de volver a moverlo. | Mover el puntero todavía capturado y medir el centro del mando antes de soltarlo. Conservar la comparación entre guardados. |
| MAP-02 | El aviso de inicio podía aparecer sin que el personaje llegase. | Exigir también entrada al salón y salida visible en 30 s. Si falla, conservar evidencia de la ruta. |
| VIS-02 y VIS-09 | Día y calidad automática son valores por defecto. Podía perderse el dato y aparentar éxito. | Comprobar la transición persistida y la interfaz tras recargar. |
| DAT-04 | El centro dentro del mapa admite parte del cuerpo fuera. | Añadir radio y holgura al oráculo, manteniendo las comprobaciones anteriores. La orientación de la montura se valida con el motor. |
| MUN-06 y MUN-09 | Comparten el estado de salto pero usan botón y teclado. El texto y aria-busy no demuestran la trayectoria. | Mantener ambos contratos de entrada. La nueva prueba F13 contrasta la trayectoria con la ecuación del salto. |
| CAS-03 y MOV-08 | Ambas salen por la puerta. La segunda cubre obstrucciones en móvil y continuidad al volver al inicio. | Mantener ambas y no forzar clics. |
| REC-06 y REC-07 | Mismo recurso bloqueado. Una valida el aviso y el foco, otra la vía alternativa al perfil. | Mantener resultados independientes. |
| MUN-01 y MOV-01 | Un lienzo con tamaño válido o una captura pueden estar en blanco. | Limitarlos a dimensiones, foco y accesibilidad. REC-10 muestrea píxeles en render alternativo. Sigue pendiente inspeccionar GPU. |
| INP-02 a INP-06, CAM-05 | Esperan escrituras periódicas. Los cinco INP ocuparon entre 12,1 y 12,3 s cada uno. | Riesgo temporal. Conservar condiciones sobre nuevos guardados, sin pausas fijas ni reintentos que oculten fallos. |
| MUN-06 y MUN-09 | Un salto breve puede terminar antes de observar aria-busy en una máquina saturada. | Registrar si el fallo se reproduce y comparar con F13 antes de atribuirlo a la física. |

No hubo IDs repetidos ni cuerpos literales iguales. Los solapamientos funcionales anteriores son parciales. Un resultado verde no demuestra por sí solo que el oráculo rechace toda regresión.

## Estabilidad

Se localizaron dos informes locales con los mismos 134 títulos y 134 aprobados. Cambió la huella entre candidatos. No hay suficientes repeticiones idénticas para estimar la tasa de intermitencia. Los fallos históricos de MOV-08 no prueban flakiness.

Para investigar, repetir la etapa completa al menos tres veces con el mismo par de commits, SO, arquitectura, Node, Chrome, configuración y huella. Conservar cada artefacto por separado. Ejecutar `node scripts/stability.cjs corrida1 corrida2 corrida3` sobre directorios descomprimidos. Rechaza duplicados o entornos mezclados, separa ausentes y señala IDs que alternan fallo y éxito. Clasificar tras revisar la captura, el paso, la red y el estado del producto. No reintentar hasta obtener verde.
