# Decisión de cobertura

65 candidatos, agrupados por riesgo. Cada fila es una decisión de cobertura, no un incremento del recuento E2E. Alta prioriza pérdida de datos, bloqueo y acceso al CV. Media cubre degradación de navegación o presentación. Las tolerancias de distancia se expresan en metros.

**Lectura de la matriz.** Base indica comprobación existente en la revisión anterior. Cambio identifica una aserción o prueba añadida, pendiente de ejecución revisada. Manual exige dispositivo o inspección y sigue pendiente. Muestra remite al informe local, sin certificar otros equipos. Los nombres de archivos del motor corresponden a la candidata privada.

- La unidad aísla el cálculo y usa magnitudes numéricas. La integración usa el conjunto real de colisionadores o punteros.
- Cypress es la primera opción para el recorrido observable. Playwright cubre diferencias entre motores y píxeles de interfaces estables. Una simulación de ratón no reproduce un gesto físico.
- El rendimiento exige instrumentación. Los recortes visuales, el tacto real y la presión térmica necesitan inspección adicional.

## Físicas y colisiones

| ID | Riesgo | Criterio observable | Capa y referencia | Estado |
|---|---|---|---|---|
| F01 | Alta | Un barrido largo no atraviesa una pared de 2 cm | Unidad · physics.test, thin wall | Base |
| F02 | Alta | La componente tangencial se conserva al rozar la pared | Unidad · physics.test, diagonal | Base |
| F03 | Media | Se puede pasar por fuera de una esquina redondeada | Unidad · physics.test, rounded | Base |
| F04 | Alta | Dos normales simultáneas detienen al cuerpo sin penetración | Unidad · physics.test, inside corner | Base |
| F05 | Alta | La fachada conserva su giro al transformar la escena | Integración · physics.test, rotated | Base |
| F06 | Media | Un tronco desvía radialmente, sin esquina ficticia | Unidad · physics.test, circular | Base |
| F07 | Alta | No se invoca montura si la huella invade una pared | Unidad · physics.test, longer footprint | Base |
| F08 | Alta | La cabeza no cruza el techo y se anula la velocidad ascendente | Unidad · physics.test, ceiling | Base |
| F09 | Media | Se suben peldaños bajos sin salto en ambos modos | Unidad · physics.test, shallow steps | Base |
| F10 | Alta | El salto diagonal mantiene todos los discos dentro de las cuatro esquinas, tolerancia 1e−7 | Unidad · realm-recovery, diagonal turns | Base |
| F11 | Alta | En cada pared, 24 rumbos y tres recargas mantienen la proyección a menos de 1e−7 | Unidad · phase5-boundaries F11 | Cambio |
| F12 | Alta | Hueco de 90 cm, el peatón cruza y la montura queda antes de la puerta | Unidad · phase5-boundaries F12 | Cambio |
| F13 | Alta | Salto libre según altura máxima entre cero y v₀t−9t², error inferior a 1e−7 en tres cadencias | Unidad · phase5-boundaries F13 | Cambio |
| F14 | Alta | El destino del mapa abre el salón en 30 s y habilita la salida | Cypress · MAP-02 | Cambio |
| F15 | Alta | Ninguna entrada de la cuadrícula queda incrustada más de 1e−5 | Integración · realm-integration, 4.211 entradas | Base |

## Cámara

| ID | Riesgo | Criterio observable | Capa y referencia | Estado |
|---|---|---|---|---|
| C01 | Media | Acercar reduce el radio y conserva x,z con tolerancia 0,02 | Cypress CAM-01 | Base |
| C02 | Media | Desde la vista inicial el radio mínimo es 10 | Cypress CAM-02 | Base |
| C03 | Media | Desde la vista inicial el radio máximo es 38 | Cypress CAM-03 | Base |
| C04 | Media | El arrastre cambia el rumbo más de 0,1 rad | Cypress CAM-04 | Base |
| C05 | Media | Volver del retrato restaura la órbita con error de hasta 0,001 rad | Cypress CAM-05 | Base |
| C06 | Alta | Tras corregir un impacto cercano, el segmento queda libre | Unidad · realm-camera, short camera hit | Base |
| C07 | Alta | La pared próxima limita antes de 0,24 m en cuatro rumbos y tres radios | Unidad · phase5-boundaries C07 | Cambio |
| C08 | Media | Una pared bajo el segmento no acerca la cámara | Unidad · physics.test, camera clipping | Base |
| C09 | Media | La misma rueda fraccionada conserva el zoom final | Unidad · realm-camera, fractional | Base |
| C10 | Alta | Orbitar 360° en arco y puerta a ambos extremos de zoom, a pie y montado. Sin interior de mallas ni desaparición del avatar | Manual · vídeo de GPU física | Manual |

## Rendimiento

| ID | Riesgo | Criterio observable | Capa y referencia | Estado |
|---|---|---|---|---|
| R01 | Alta | FPS sobre intervalos de render frente al objetivo del perfil | Instrumentación · all.fps | Muestra |
| R02 | Alta | P50, P95, P99 y conteo de intervalos mayores de 50 ms por ventana | Instrumentación · frameMs, over50ms | Muestra |
| R03 | Alta | Del clic a controles y de confirmar a cambio de tema observable, ambos con marcas válidas | Instrumentación · controlsMs, responseMs | Muestra |
| R04 | Media | Recursos de modelos recibidos y tres cambios de modelo registrados | Instrumentación · resources, modelChanges | Muestra |
| R05 | Media | Heap JS por ventana si está disponible, nulo si falta | Instrumentación · heapMiB | Muestra |
| R06 | Media | Llamadas de dibujo por frame si el render las expone | Instrumentación · draws | Muestra |
| R07 | Alta | Tras 20 min comparar minutos 1 y 20. Investigar caída de FPS superior al 10 % o aumento de P95 superior al 20 % | Instrumentación · first, last | Pendiente |
| R08 | Alta | Caída sostenida activa reducción de calidad, sin oscilar al alza | Unidad · visit-performance, sustained slow frames | Base |

## Tacto y entradas simultáneas

| ID | Riesgo | Criterio observable | Capa y referencia | Estado |
|---|---|---|---|---|
| T01 | Alta | Joystick desplaza más de 0,2 y al soltar deriva menos de 0,02 | Cypress INP-05, puntero | Base |
| T02 | Alta | Tras blur y movimiento sin soltar, centro a menos de 2 px y deriva inferior a 0,02 | Cypress INP-06 | Cambio |
| T03 | Media | El botón Avanzar desplaza más de 0,2 sin arrastre | Cypress INP-07 | Base |
| T04 | Alta | Soltar mando mantiene W hasta soltar la tecla | Integración · realm-integration, gestures | Base |
| T05 | Alta | Al girar 390×844 a 844×390 no queda un mando activo | Integración · realm-integration, gestures | Base |
| T06 | Alta | La pérdida de foco vacía los contactos de cámara | Integración · realm-integration, gestures | Base |
| T07 | Media | Una pinza de 40 px cambia el radio en −2 | Integración · realm-integration, pinch | Base |
| T08 | Media | Tras levantar un dedo, 35 px cambian el giro en −0,21 rad | Integración · realm-integration, pinch | Base |
| T09 | Alta | Controles de 44 × 44 o más, sin solapes al girar. Salir sustituye a Montar en el salón. Regreso a la plaza y visita recuperable | Cypress MOV-01 a MOV-04, MOV-07 y MOV-08 | Cambio |
| T10 | Alta | Joystick y salto a la vez en iOS y Android. Salto único y parada al soltar | Integración · jumpWhileMoving en Chrome. Repetir cinco veces por teléfono | Manual |
| T11 | Alta | Bloquear y desbloquear durante pinza. Sin deriva 5 s y nueva pinza operativa | Manual · comprobar ambos sistemas | Manual |
| T12 | Media | Rotar con dos contactos y barra del navegador desplegada. Mando y puerta accesibles sin solaparse | Manual · comparar ambas orientaciones | Manual |

## Persistencia

| ID | Riesgo | Criterio observable | Capa y referencia | Estado |
|---|---|---|---|---|
| P01 | Alta | JSON roto ofrece partida nueva | Cypress REC-01 | Base |
| P02 | Alta | Versión incompatible no se reanuda | Cypress REC-02 | Base |
| P03 | Alta | Se rechazan coordenadas no numéricas | Cypress REC-03 | Base |
| P04 | Alta | Centro a 0,362 o más del borde con tolerancia 1e−7, zoom 45 y marca de guardado | Cypress DAT-04 | Cambio |
| P05 | Alta | Cuota agotada permite explorar | Cypress DAT-02 | Base |
| P06 | Alta | El borrado conserva claves ajenas y desactiva escrituras del juego | Cypress PRV-02 | Base |
| P07 | Media | Persistir noche y día antes de verificar la recarga | Cypress VIS-02 | Cambio |
| P08 | Media | Calidad fluida pasa a automática en almacenamiento y persiste tras recargar | Cypress VIS-09 | Cambio |
| P09 | Alta | Fallo del salón preserva el JSON exacto. Recuperar en (1, 4), guardar y salir en los tres motores | Playwright compatibility | Cambio |
| P10 | Alta | Opciones ausentes de v1 se normalizan conservando crónicas | Unidad · visit-performance, legacy | Base |

## Regresión visual

Para V01–V06 se exige igualdad de dimensiones y hasta ocho píxeles distintos con umbral 0,12. Revisar cualquier diferencia antes de renovar una referencia.

| ID | Riesgo | Criterio observable | Capa y referencia | Estado |
|---|---|---|---|---|
| V01 | Alta | CV y perfil en portada a 1280 px | Playwright visual V01 | Cambio |
| V02 | Alta | CV y perfil en portada a 390 px | Playwright visual V02 | Cambio |
| V03 | Alta | Caso y acceso al juego a 320 px | Playwright visual V03 | Cambio |
| V04 | Alta | Descarga desde el perfil a 390 px | Playwright visual V04 | Cambio |
| V05 | Media | Acciones de la ficha a 1280 px | Playwright visual V05 | Cambio |
| V06 | Media | Acciones de la ficha a 390 px | Playwright visual V06 | Cambio |
| V07 | Alta | Contrastar captura antes y después de abrir la mochila. Puerta visible y sin obstrucción al cerrar | Manual · MOV-08 y vídeo en teléfono | Manual |
| V08 | Media | Cambiar día y noche durante una órbita. Sin destellos ni sombras residuales | Manual · vídeo en GPU | Manual |
| V09 | Alta | Red lenta, montar y desmontar antes de la sustitución del modelo. Sin duplicados ni jinete flotante | Manual · vídeo y tiempos de recursos | Manual |
| V10 | Media | Plataforma estrecha a 200 % de texto. Sin recorte interno de enlaces ni iconos | Manual · complementar LEC-02 en lector real | Manual |

En cada procedimiento manual anotar dispositivo, SO, navegador, versión de ambos repositorios, orientación, pasos, resultado observado y evidencia privada. Registrar fallos reproducibles como incidencia. No contabilizar una captura de diagnóstico como comparación automática.
