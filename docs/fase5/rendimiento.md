# Rendimiento del mundo 3D

## Medición exploratoria del 18 de diciembre de 2026

Candidata `0e193ed`, instrumento `cf25a1e`. Apple M2, 8 GiB, macOS 27.2.1 ARM64, Chrome 159.0.8154.59 sin ventana, WebGL 2, ventana de 1280 × 720, DPR 1 y búfer de 1600 × 900. Carga local con caché fría. Calidad automática, que eligió detalle durante toda la ventana. Escena fija en la plaza, con montura y sin música. Tras 3 s de calentamiento se registraron 1.763 fotogramas durante 29.981,8 ms. [Muestras y marcas de recursos](muestra.json).

| Indicador | Medición |
|---|---:|
| FPS medios del render | 58,77 |
| Intervalos P50 / P95 / P99 | 16,7 / 18,8 / 33,8 ms |
| Intervalos superiores a 50 ms | 0 |
| Clic en entrar hasta diálogo visible | 898 ms |
| Confirmar hasta respuesta observable al cambio de tema | 381 ms |
| Último cambio de modelo observado desde el clic de entrada | 1.559 ms |
| Llamadas de dibujo P50 / P95 | 484 / 484 |
| Heap JS observable P50 / P95 | 56,62 / 62,57 MiB |
| FPS primera mitad / segunda mitad | 57,53 / 60,00 |

Los tres cambios de modelo se observaron a los 954, 1.005 y 1.559 ms. La montura se solicita después de entrar. Los valores incluyen el orden de interacción. Las solicitudes individuales se registran aparte. La respuesta al tema incluye la automatización y sirve como aproximación operativa a la interacción. No sumar los dos tiempos, separados por la configuración del jugador.

El P99 equivale a unos dos intervalos de 60 Hz. Esta muestra no certifica 60 FPS estables ni permite atribuir una causa. Los dos tramos de 15 s tampoco descartan degradación prolongada. La sesión de 20 minutos queda pendiente de revisión.

## Protocolo reproducible

| Perfil de referencia | Dispositivo y condiciones | Objetivo para evaluar |
|---|---|---|
| PC moderno | Equipo de sobremesa con GPU dedicada, 1920 × 1080 CSS, DPR 1, alimentación de red | 60 FPS |
| Portátil convencional | GPU integrada, 1366 × 768 CSS, DPR 1, conectado, modo equilibrado | 30–60 FPS según equipo |
| Móvil de gama media | Android físico, 6–8 GiB, vertical y horizontal, registrar viewport y DPR nativos, batería >50 %, ahorro desactivado | 30 FPS |

1. Usar el mismo árbol dist y navegador estable de referencia. Registrar CPU, GPU declarada, RAM, SO, compilación del navegador, alimentación, temperatura observable, resolución, DPR, Hz, calidad efectiva, modo de render y red. Fijar 60 Hz cuando sea posible. Cerrar cargas concurrentes. Si falta un dato, indicarlo.
2. Servir en local. En ordenador, instalar Chrome y dependencias de QA. Ejecutar `HEADED=1 SAMPLE_SECONDS=60 npm run perf`. Para reproducir la medición breve, omitir HEADED y usar `SAMPLE_SECONDS=30`. El capturador admite ancho y alto mediante WIDTH y HEIGHT. Verificar el entorno real antes de asignar un perfil. Usar tres repeticiones por condición y conservar los JSON independientes.
3. Entrar, seleccionar controles, Calidad y música apagada. Repetir con Rendimiento. Confirmar, cambiar el tema y restaurarlo, montar y permanecer en la plaza durante la muestra. El capturador automatiza este tramo en Chrome de escritorio. Repetir aparte con movimiento, entrada y salida del castillo y cambios de vista. Identificar las sesiones con maniobras, sin mezclarlas con la plaza fija.
4. En móvil real usar depuración remota de Chrome, misma versión local por reenvío de puerto, panel Performance y Resource Timing. Registrar los intervalos de render con el mismo punto de instrumentación en una copia local o marcar la métrica como no disponible. Las capturas del compositor y los intervalos de render miden cosas distintas. No presentar una ventana estrecha como medición física.
5. Para uso prolongado, `SAMPLE_SECONDS=1200 npm run perf`. Comparar los primeros y últimos 60 s de la misma escena. Investigar descenso de FPS mayor del 10 %, aumento del P95 mayor del 20 % o descenso de calidad. Repetir aislado antes de concluir. Si hay cambio de pestaña, errores o una interrupción, descartar la captura y documentar el motivo.
6. Informar por dispositivo la mediana de las tres ejecuciones, el peor P95 y los cambios de calidad. Como criterio exploratorio, FPS ≥95 % del objetivo, P95 ≤1,2 veces el presupuesto y P99 ≤2 veces el presupuesto en cada repetición. Usar 16,67 ms a 60 FPS o 33,33 ms a 30 FPS. En portátil declarar el objetivo elegido antes de medir. No bloquear integraciones por estas cifras provisionales.

El instrumento cronometra la salida de render en memoria. FPS = 1.000 × (N−1) / tiempo entre la primera y la última salida en ms. Percentiles por rango superior, sin borrar pausas. El recuento procede de renderer.info y el heap de performance.memory si existe. El heap puede estar cuantizado y el propio instrumento añade coste. No se mide memoria GPU, consumo total de proceso, latencia física de pantalla ni tiempo de ejecución de GPU. Los tres perfiles físicos siguen pendientes.

## Comparar los dos modos

Usar `QUALITY_MODE=detail SAMPLE_SECONDS=1200 npm run perf` y después `QUALITY_MODE=fluid SAMPLE_SECONDS=1200 npm run perf` sin otras cargas. Repetir invirtiendo el orden y manteniendo equipo, navegador, temperatura, ventana y alimentación. Verificar el campo `preset`, la huella y la resolución real antes de comparar tiempos y llamadas de dibujo. Los informes anteriores a los dos modos conservan el ajuste original.
