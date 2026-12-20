# Plan de pruebas · 134 casos

Archivo de la Alianza. Inventario auditado el 18 de diciembre de 2026. [Criterios y riesgos](fase5/riesgos.md).

## Riesgos y alcance

Prioridad alta: acceso al portfolio y CV, recuperación frente a fallos, conservación de visitas, controles utilizables y accesibilidad. Prioridad media: cámara, montura, mapa y preferencias. Los casos del mundo verifican estados observables y movimiento, sin certificar toda la física o el render.

Los archivos se agrupan en entrada, navegación, personaje, persistencia y accesibilidad. Las categorías de las tablas conservan los nombres de los comandos específicos. Las tandas contienen 43, 46 y 45 casos.

## Controles móviles

[La comprobación compartida](../cypress/support/controles-moviles.js) mide los controles en píxeles CSS y consulta qué elemento recibe el toque central. Exige objetivos de al menos 44 × 44, dentro de la ventana y sin solaparse. Las flechas forman parte del joystick y dejan libre el centro para arrastrar.

| Casos | Comprobación |
| --- | --- |
| MOV-01, MOV-02, MOV-03 y MOV-07 | Joystick a la izquierda, acciones a la derecha y herramientas arriba. Se cubren 320 × 568, 390 × 844, 568 × 320, 844 × 390 y 1440 × 900 con el modo móvil seleccionado. |
| MOV-04 a MOV-06 | Cambio de vista, salto con montura, mapa y guía táctil. |
| MOV-08 | Salir sustituye a Montar en el salón. Abrir la mochila, cerrarla y girar la pantalla mantienen la salida accesible. Al regresar se recupera Montar. |
| INP-05 a INP-07 | Arrastre proporcional al tamaño del mando, parada al soltar o perder el foco y avance con un toque. |
| AJU-01, REI-05 y VIS-07 | Cambio de modo, reapertura de ajustes y recuperación del modo guardado. |
| AXE-12 y LEC-03 | Mapa con el modo móvil activo y apertura, cierre y retorno del foco de la mochila. |

El script de integración del motor simula el salto con un segundo contacto mientras se mantiene el joystick. La prueba física en iOS y Android sigue siendo manual.

## Inventario por tanda

### Tanda 1 · 43 casos

Comando: `npm run test:tanda1`.

| Área | ID | Escenario |
| --- | --- | --- |
| [entrada](../cypress/e2e/entrada/bienvenida.cy.js) | ENT-02 | ofrece el CV y el contacto directamente sin cargar el juego |
| [entrada](../cypress/e2e/entrada/bienvenida.cy.js) | ENT-04 | abre los proyectos y el contacto mediante anclas de la portada |
| [entrada](../cypress/e2e/entrada/bienvenida.cy.js) | ENT-05 | sirve la identidad y la experiencia en el HTML inicial |
| [navegacion](../cypress/e2e/navegacion/perfil.cy.js) | PER-02 | navega a todas las secciones desde el menú |
| [navegacion](../cypress/e2e/navegacion/perfil.cy.js) | PER-05 | vuelve a la portada del portfolio |
| [entrada](../cypress/e2e/entrada/contenido-perfil.cy.js) | PER-03 | ofrece destinos profesionales correctos y seguros |
| [entrada](../cypress/e2e/entrada/perfil-responsive.cy.js) | PER-06 | mantiene contenido y contacto utilizables en móvil |
| [entrada](../cypress/e2e/entrada/perfil-responsive.cy.js) | PER-07 | mantiene contenido y contacto utilizables en escritorio |
| [navegacion](../cypress/e2e/navegacion/paneles-reino.cy.js) | REI-02 | muestra la ayuda y permite cerrarla |
| [navegacion](../cypress/e2e/navegacion/paneles-reino.cy.js) | REI-03 | recorre las cinco secciones del currículum |
| [navegacion](../cypress/e2e/navegacion/paneles-reino.cy.js) | REI-04 | abre un mapa con destinos disponibles |
| [navegacion](../cypress/e2e/navegacion/paneles-reino.cy.js) | REI-05 | cambia a controles móviles y conserva las preferencias al reabrir |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-03 | desmonta y recupera el estado del centinela |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-04 | activa la cámara de retrato |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-05 | vuelve del retrato a la vista de ciudad |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-06 | inicia un salto y vuelve a estar en el suelo |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-07 | la tecla V cambia la cámara cuando el mundo tiene foco |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-08 | la tecla M activa la montura |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-09 | Espacio dispara el salto desde el mundo |
| [personaje](../cypress/e2e/personaje/acciones.cy.js) | MUN-10 | W desplaza al personaje y guarda una posición diferente |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-01 | vuelve de controles móviles a PC |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-02 | activa el movimiento ambiental completo |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-03 | reduce el movimiento ambiental tras activarlo |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-04 | ajusta el volumen y actualiza su porcentaje |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-05 | la música desactivada deja el audio en pausa |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-06 | Rendimiento reduce el lienzo frente a Calidad sin cambiar la vista |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-07 | conserva el modo Calidad al reabrir ajustes |
| [personaje](../cypress/e2e/personaje/preferencias.cy.js) | AJU-08 | el acceso rápido alterna Rendimiento y Calidad en ambos sentidos |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-01 | entra al castillo y muestra sus cinco objetos |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-02 | sale del castillo con Volver a la plaza |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-03 | sale por el control de la puerta |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-04 | impide montar dentro del castillo |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-05 | desmonta al entrar con la montura invocada |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-06 | registra la primera crónica sin duplicarla al reabrir |
| [navegacion](../cypress/e2e/navegacion/castillo.cy.js) | CAS-07 | completa cinco crónicas al leer todas las secciones |
| [entrada](../cypress/e2e/entrada/smoke-perfil.cy.js) | ENT-01 | presenta a Pablo y abre el caso de estudio en un clic |
| [entrada](../cypress/e2e/entrada/smoke-perfil.cy.js) | ENT-03 | abre el perfil profesional desde la bienvenida |
| [entrada](../cypress/e2e/entrada/smoke-perfil.cy.js) | PER-01 | presenta identidad, especialidad y experiencia QA |
| [entrada](../cypress/e2e/entrada/smoke-perfil.cy.js) | PER-04 | entrega un CV PDF real desde el enlace de descarga |
| [personaje](../cypress/e2e/personaje/smoke-reino.cy.js) | REI-01 | abre y cierra el contacto profesional |
| [personaje](../cypress/e2e/personaje/smoke-reino.cy.js) | MUN-01 | prepara una superficie de render con tamaño válido |
| [personaje](../cypress/e2e/personaje/smoke-reino.cy.js) | MUN-02 | invoca la montura desde la plaza |
| [personaje](../cypress/e2e/personaje/smoke-reino.cy.js) | TEC-13 | I abre y cierra la mochila y devuelve el foco al mundo |

### Tanda 2 · 46 casos

Comando: `npm run test:tanda2`.

| Área | ID | Escenario |
| --- | --- | --- |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-01 | Escape cierra la ayuda y devuelve el foco al botón de origen |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-02 | Escape cierra el mapa y devuelve el foco al botón de origen |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-03 | Escape cierra el currículum |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-04 | Escape cierra el contacto |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-05 | Tab avanza entre los controles del contacto |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-06 | Enter activa el cierre de la ayuda |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-07 | un atajo dentro de un diálogo no mueve la cámara |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-08 | el atajo de montura no actúa con foco en la barra |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-09 | mantener M no alterna la montura repetidamente |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-10 | mantener V no alterna la cámara repetidamente |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-11 | los selectores de ajustes tienen etiquetas utilizables |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-12 | una pestaña del CV se puede activar con Enter |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-14 | Escape devuelve el foco al botón de mochila |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-15 | Tab mantiene el foco dentro de la mochila |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-16 | I no abre la mochila mientras otro diálogo está activo |
| [navegacion](../cypress/e2e/navegacion/teclado.cy.js) | TEC-17 | el botón de cerrar permite reabrir desde el control de origen |
| [navegacion](../cypress/e2e/navegacion/mapa.cy.js) | MAP-01 | el mapa enumera los seis lugares del distrito |
| [navegacion](../cypress/e2e/navegacion/mapa.cy.js) | MAP-02 | elegir el castillo desde la lista inicia su recorrido |
| [navegacion](../cypress/e2e/navegacion/mapa.cy.js) | MAP-03 | Enter activa un destino del mapa gráfico |
| [navegacion](../cypress/e2e/navegacion/mapa.cy.js) | MAP-04 | el mapa señala la posición actual del personaje |
| [navegacion](../cypress/e2e/navegacion/mapa.cy.js) | MAP-05 | elegir una ruta desde el castillo devuelve al exterior |
| [navegacion](../cypress/e2e/navegacion/mapa.cy.js) | MAP-06 | iniciar una ruta cancela la cámara de retrato |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-01 | el canvas ocupa la ventana del móvil sin desbordarla |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-02 | el canvas se adapta al girar la pantalla |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-03 | volver a escritorio conserva el modo elegido |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-04 | los botones de cámara y montura son utilizables en móvil |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-05 | el mapa permite elegir destino en móvil |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-06 | la ayuda se puede leer y cerrar en móvil |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-07 | los ajustes siguen disponibles en una pantalla estrecha |
| [personaje](../cypress/e2e/personaje/pantallas.cy.js) | MOV-08 | la puerta permite regresar a la plaza en móvil |
| [entrada](../cypress/e2e/entrada/contacto.cy.js) | CON-01 | confirma la copia cuando el navegador la permite |
| [entrada](../cypress/e2e/entrada/contacto.cy.js) | CON-02 | ofrece una alternativa cuando se rechaza la copia |
| [entrada](../cypress/e2e/entrada/contacto.cy.js) | CON-03 | el contacto del reino apunta a los perfiles profesionales |
| [entrada](../cypress/e2e/entrada/contacto.cy.js) | CON-04 | se puede consultar el perfil ligero desde el reino |
| [personaje](../cypress/e2e/personaje/camara.cy.js) | CAM-01 | la rueda acerca la cámara sin mover al personaje |
| [personaje](../cypress/e2e/personaje/camara.cy.js) | CAM-02 | el zoom no atraviesa su límite cercano |
| [personaje](../cypress/e2e/personaje/camara.cy.js) | CAM-03 | el zoom respeta su límite lejano |
| [personaje](../cypress/e2e/personaje/camara.cy.js) | CAM-04 | arrastrar el mundo cambia su orientación |
| [personaje](../cypress/e2e/personaje/camara.cy.js) | CAM-05 | cambia la orientación de la cámara mediante un botón |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-01 | las flechas también desplazan al personaje |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-02 | soltar la tecla detiene el desplazamiento |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-03 | perder el foco de la ventana libera las teclas de movimiento |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-04 | cerrar un diálogo no reanuda una tecla que se mantenía pulsada |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-05 | arrastrar y soltar el joystick mueve y detiene al personaje |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-06 | perder el foco durante el joystick no deja movimiento atascado |
| [personaje](../cypress/e2e/personaje/movimiento.cy.js) | INP-07 | avanza con un toque sin arrastrar el joystick |

### Tanda 3 · 45 casos

Comando: `npm run test:tanda3`.

| Área | ID | Escenario |
| --- | --- | --- |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-01 | conserva la noche después de recargar |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-02 | conserva la vuelta al día después de recargar |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-03 | restaura la montura en el exterior |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-04 | continúa dentro del castillo |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-05 | conserva las crónicas descubiertas |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-06 | empezar de nuevo borra el progreso y la noche |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-07 | conserva la disposición móvil tras recargar |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-08 | conserva la preferencia de movimiento completo |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-09 | conserva ambos modos gráficos al recargar |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-10 | conserva un volumen elegido por el visitante |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-11 | no vuelve a activar la música silenciada |
| [persistencia](../cypress/e2e/persistencia/visitas.cy.js) | VIS-12 | una visita guardada mantiene el acceso directo al perfil |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | DAT-01 | permite explorar si no se puede leer el almacenamiento |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | DAT-02 | permite explorar cuando se agota la cuota de guardado |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | DAT-03 | descarta crónicas desconocidas y duplicadas de una visita |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | DAT-04 | limita las coordenadas y el zoom de una visita fuera de rango |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | DAT-05 | ignora preferencias guardadas con una estructura incorrecta |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | PRV-01 | permite consultar las políticas y jugar sin persistencia |
| [persistencia](../cypress/e2e/persistencia/almacenamiento.cy.js) | PRV-02 | borra solo los datos del juego y evita que reaparezcan |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-01 | ignora una visita con JSON corrupto |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-02 | ignora una versión de visita no compatible |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-03 | rechaza posiciones de visita que no son números |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-04 | recupera valores por defecto si las preferencias están corruptas |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-05 | limita el volumen e ignora opciones guardadas desconocidas |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-06 | muestra una salida clara si no se descarga el mundo |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-07 | permite entrar al perfil después de fallar el mundo |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-08 | el recorrido profesional no descarga el módulo 3D |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-09 | mantiene la plaza utilizable si falla el interior |
| [persistencia](../cypress/e2e/persistencia/fallos.cy.js) | REC-10 | conserva controles funcionales cuando WebGL no está disponible |
| [accesibilidad](../cypress/e2e/accesibilidad/entrada-movil.cy.js) | AXE-13 | bienvenida en una pantalla estrecha |
| [accesibilidad](../cypress/e2e/accesibilidad/otros-estados.cy.js) | AXE-09 | ayuda del viajero |
| [accesibilidad](../cypress/e2e/accesibilidad/otros-estados.cy.js) | AXE-10 | interior del castillo |
| [accesibilidad](../cypress/e2e/accesibilidad/otros-estados.cy.js) | AXE-11 | plaza en modo nocturno |
| [accesibilidad](../cypress/e2e/accesibilidad/otros-estados.cy.js) | AXE-12 | mapa en una pantalla móvil |
| [accesibilidad](../cypress/e2e/accesibilidad/paginas.cy.js) | AXE-01 | bienvenida en escritorio |
| [accesibilidad](../cypress/e2e/accesibilidad/paginas.cy.js) | AXE-02 | perfil profesional en escritorio |
| [accesibilidad](../cypress/e2e/accesibilidad/paginas.cy.js) | AXE-03 | perfil profesional en móvil |
| [accesibilidad](../cypress/e2e/accesibilidad/reino.cy.js) | AXE-04 | exploración de la plaza |
| [accesibilidad](../cypress/e2e/accesibilidad/reino.cy.js) | AXE-05 | diálogo de ajustes |
| [accesibilidad](../cypress/e2e/accesibilidad/reino.cy.js) | AXE-06 | diálogo del mapa |
| [accesibilidad](../cypress/e2e/accesibilidad/reino.cy.js) | AXE-07 | diálogo de contacto |
| [accesibilidad](../cypress/e2e/accesibilidad/reino.cy.js) | AXE-08 | currículum del reino |
| [accesibilidad](../cypress/e2e/accesibilidad/lectura.cy.js) | LEC-01 | el perfil cabe en una pantalla de 320 píxeles |
| [accesibilidad](../cypress/e2e/accesibilidad/lectura.cy.js) | LEC-02 | la ficha del proyecto cabe en 390 píxeles y en 320 con ampliación de texto al 200 % |
| [accesibilidad](../cypress/e2e/accesibilidad/lectura.cy.js) | LEC-03 | la mochila se abre en móvil sin desbordamiento y ofrece un cierre amplio |


## Criterio de salida

La regresión se aprueba con los 134 casos ejecutados y aprobados. Los tests del motor viven en el repositorio del sitio. El informe recoge navegador, fecha, versión del sitio y resultados.

## Revisión manual complementaria

Colisiones en las geometrías publicadas, mallas y animaciones, rendimiento en visitas largas, joystick y pellizco en dispositivos reales, sonido audible y recorrido con lector de pantalla. La simulación de ratón sobre el joystick no equivale a probar un teléfono. Los tests unitarios del motor aportan evidencia sobre la física aislada, no una certificación de toda la escena.


## Ampliación de teclado y lectura

128 casos: los 120 originales, TEC-13 a TEC-17 y LEC-01 a LEC-03. TEC-13 reside en personaje/smoke-reino.cy.js; TEC-14 a TEC-17 en navegacion/teclado.cy.js; LEC-01 a LEC-03 en accesibilidad/lectura.cy.js. La distribución de tandas cambia al mover TEC-13 al bloque smoke de la primera tanda. No conservar el reparto histórico de 40/40/40 como descripción de la batería actual.

## Visibilidad del proyecto QA · 14 de noviembre de 2026

ENT-01 comprueba el acceso directo a la ficha de QA desde la bienvenida. MUN-01 y MOV-01 comprueban el enlace de testing en el juego, también en móvil. AXE-13 comprueba que la bienvenida estrecha conserva el acceso sin desbordamiento; LEC-02 valida la ficha, su enlace al workflow y su accesibilidad automática; LEC-03 verifica que el escudo de calidad aparece seleccionado inicialmente en móvil. Se amplían las aserciones de estos escenarios, sin duplicar casos ni alterar los 128 IDs.

## Sustitución del audio · 16 de noviembre de 2026

AJU-05 conserva las comprobaciones de silencio y añade activación mediante clic nativo, reproducción desde blob, avance temporal sin error y pausa al silenciar. No aumenta el contador de 128 casos. La publicación retira el MP3 basado en SoundFont y genera el nuevo ambiente desde código; la huella incluye ahora el generador y sus avisos públicos.


## Banda sonora CC0 · 16 de noviembre de 2026

El sitio usa ahora el MP3 local Fantasy Orchestral Theme de Joth (CC0), en lugar del generador en memoria. AJU-05 comprueba la URL del archivo, conserva las comprobaciones de reproducción, silencio y recuperación desde volumen cero. La huella incluye MP3, créditos, manifiesto y licencia. Validación de esta actualización: estructura de 128 casos y cinco pruebas de infraestructura aprobadas. No se ha ejecutado Cypress manualmente ni realizado escucha para este cambio; los resultados E2E anteriores pertenecen a sus respectivas versiones y la nueva ejecución de CI se lanzará al publicar.
