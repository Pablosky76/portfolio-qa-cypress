# Inventario ejecutado el 18 de diciembre de 2026

Fuente y ámbito en [origen.json](origen.json). Duraciones de Mochawesome. Los ocho de smoke forman parte del total. Los títulos corresponden a la ejecución anterior a los refuerzos.

| ID | Escenario original | Tanda | Smoke | Resultado | ms |
|---|---|---|---|---|---:|
| [ENT-02](../../cypress/e2e/entrada/bienvenida.cy.js) | ofrece el CV y el contacto directamente sin cargar el juego | 1 |  | passed | 427 |
| [ENT-04](../../cypress/e2e/entrada/bienvenida.cy.js) | abre los proyectos y el contacto mediante anclas de la portada | 1 |  | passed | 333 |
| [ENT-05](../../cypress/e2e/entrada/bienvenida.cy.js) | sirve la identidad y la experiencia en el HTML inicial | 1 |  | passed | 17 |
| [PER-03](../../cypress/e2e/entrada/contenido-perfil.cy.js) | ofrece destinos profesionales correctos y seguros | 1 |  | passed | 84 |
| [PER-06](../../cypress/e2e/entrada/perfil-responsive.cy.js) | mantiene contenido y contacto utilizables en móvil | 1 |  | passed | 237 |
| [PER-07](../../cypress/e2e/entrada/perfil-responsive.cy.js) | mantiene contenido y contacto utilizables en escritorio | 1 |  | passed | 157 |
| [ENT-01](../../cypress/e2e/entrada/smoke-perfil.cy.js) | presenta a Pablo y abre el caso de estudio en un clic | 1 | Sí | passed | 193 |
| [ENT-03](../../cypress/e2e/entrada/smoke-perfil.cy.js) | abre el perfil profesional desde la bienvenida | 1 | Sí | passed | 140 |
| [PER-01](../../cypress/e2e/entrada/smoke-perfil.cy.js) | presenta identidad, especialidad y experiencia QA | 1 | Sí | passed | 66 |
| [PER-04](../../cypress/e2e/entrada/smoke-perfil.cy.js) | entrega un CV PDF real desde el enlace de descarga | 1 | Sí | passed | 50 |
| [CAS-01](../../cypress/e2e/navegacion/castillo.cy.js) | entra al castillo y muestra sus cinco objetos | 1 |  | passed | 1608 |
| [CAS-02](../../cypress/e2e/navegacion/castillo.cy.js) | sale del castillo con Volver a la plaza | 1 |  | passed | 1384 |
| [CAS-03](../../cypress/e2e/navegacion/castillo.cy.js) | sale por el control de la puerta | 1 |  | passed | 1377 |
| [CAS-04](../../cypress/e2e/navegacion/castillo.cy.js) | impide montar dentro del castillo | 1 |  | passed | 1352 |
| [CAS-05](../../cypress/e2e/navegacion/castillo.cy.js) | desmonta al entrar con la montura invocada | 1 |  | passed | 1329 |
| [CAS-06](../../cypress/e2e/navegacion/castillo.cy.js) | registra la primera crónica sin duplicarla al reabrir | 1 |  | passed | 1402 |
| [CAS-07](../../cypress/e2e/navegacion/castillo.cy.js) | completa cinco crónicas al leer todas las secciones | 1 |  | passed | 1558 |
| [REI-02](../../cypress/e2e/navegacion/paneles-reino.cy.js) | muestra la ayuda y permite cerrarla | 1 |  | passed | 1588 |
| [REI-03](../../cypress/e2e/navegacion/paneles-reino.cy.js) | recorre las cinco secciones del currículum | 1 |  | passed | 1670 |
| [REI-04](../../cypress/e2e/navegacion/paneles-reino.cy.js) | abre un mapa con destinos disponibles | 1 |  | passed | 1384 |
| [REI-05](../../cypress/e2e/navegacion/paneles-reino.cy.js) | cambia a controles móviles y conserva las preferencias al reabrir | 1 |  | passed | 1494 |
| [PER-02](../../cypress/e2e/navegacion/perfil.cy.js) | navega a todas las secciones desde el menú | 1 |  | passed | 606 |
| [PER-05](../../cypress/e2e/navegacion/perfil.cy.js) | vuelve a la portada del portfolio | 1 |  | passed | 209 |
| [MUN-03](../../cypress/e2e/personaje/acciones.cy.js) | desmonta y recupera el estado del centinela | 1 |  | passed | 1365 |
| [MUN-04](../../cypress/e2e/personaje/acciones.cy.js) | activa la cámara de retrato | 1 |  | passed | 1209 |
| [MUN-05](../../cypress/e2e/personaje/acciones.cy.js) | vuelve del retrato a la vista de ciudad | 1 |  | passed | 1275 |
| [MUN-06](../../cypress/e2e/personaje/acciones.cy.js) | inicia un salto y vuelve a estar en el suelo | 1 |  | passed | 1845 |
| [MUN-07](../../cypress/e2e/personaje/acciones.cy.js) | la tecla V cambia la cámara cuando el mundo tiene foco | 1 |  | passed | 1145 |
| [MUN-08](../../cypress/e2e/personaje/acciones.cy.js) | la tecla M activa la montura | 1 |  | passed | 1078 |
| [MUN-09](../../cypress/e2e/personaje/acciones.cy.js) | Espacio dispara el salto desde el mundo | 1 |  | passed | 1868 |
| [MUN-10](../../cypress/e2e/personaje/acciones.cy.js) | W desplaza al personaje y guarda una posición diferente | 1 |  | passed | 6079 |
| [AJU-01](../../cypress/e2e/personaje/preferencias.cy.js) | vuelve de controles móviles a PC | 1 |  | passed | 1550 |
| [AJU-02](../../cypress/e2e/personaje/preferencias.cy.js) | activa el movimiento ambiental completo | 1 |  | passed | 1357 |
| [AJU-03](../../cypress/e2e/personaje/preferencias.cy.js) | reduce el movimiento ambiental tras activarlo | 1 |  | passed | 1253 |
| [AJU-04](../../cypress/e2e/personaje/preferencias.cy.js) | ajusta el volumen y actualiza su porcentaje | 1 |  | passed | 1212 |
| [AJU-05](../../cypress/e2e/personaje/preferencias.cy.js) | la música desactivada deja el audio en pausa | 1 |  | passed | 1712 |
| [AJU-06](../../cypress/e2e/personaje/preferencias.cy.js) | permite seleccionar calidad automática | 1 |  | passed | 1337 |
| [AJU-07](../../cypress/e2e/personaje/preferencias.cy.js) | conserva la preferencia de detalle al reabrir ajustes | 1 |  | passed | 1268 |
| [AJU-08](../../cypress/e2e/personaje/preferencias.cy.js) | el acceso rápido cambia de fluida a automática | 1 |  | passed | 1121 |
| [MUN-01](../../cypress/e2e/personaje/smoke-reino.cy.js) | prepara una superficie de render con tamaño válido | 1 | Sí | passed | 1113 |
| [MUN-02](../../cypress/e2e/personaje/smoke-reino.cy.js) | invoca la montura desde la plaza | 1 | Sí | passed | 1048 |
| [REI-01](../../cypress/e2e/personaje/smoke-reino.cy.js) | abre y cierra el contacto profesional | 1 | Sí | passed | 1257 |
| [TEC-13](../../cypress/e2e/personaje/smoke-reino.cy.js) | I abre y cierra la mochila y devuelve el foco al mundo | 1 | Sí | passed | 1043 |
| [CON-01](../../cypress/e2e/entrada/contacto.cy.js) | confirma la copia cuando el navegador la permite | 2 |  | passed | 1495 |
| [CON-02](../../cypress/e2e/entrada/contacto.cy.js) | ofrece una alternativa cuando se rechaza la copia | 2 |  | passed | 1186 |
| [CON-03](../../cypress/e2e/entrada/contacto.cy.js) | el contacto del reino apunta a los perfiles profesionales | 2 |  | passed | 1090 |
| [CON-04](../../cypress/e2e/entrada/contacto.cy.js) | se puede consultar el perfil ligero desde el reino | 2 |  | passed | 1211 |
| [MAP-01](../../cypress/e2e/navegacion/mapa.cy.js) | el mapa enumera los seis lugares del distrito | 2 |  | passed | 1370 |
| [MAP-02](../../cypress/e2e/navegacion/mapa.cy.js) | elegir el castillo desde la lista inicia su recorrido | 2 |  | passed | 1190 |
| [MAP-03](../../cypress/e2e/navegacion/mapa.cy.js) | Enter activa un destino del mapa gráfico | 2 |  | passed | 1181 |
| [MAP-04](../../cypress/e2e/navegacion/mapa.cy.js) | el mapa señala la posición actual del personaje | 2 |  | passed | 1160 |
| [MAP-05](../../cypress/e2e/navegacion/mapa.cy.js) | elegir una ruta desde el castillo devuelve al exterior | 2 |  | passed | 3039 |
| [MAP-06](../../cypress/e2e/navegacion/mapa.cy.js) | iniciar una ruta cancela la cámara de retrato | 2 |  | passed | 1351 |
| [TEC-01](../../cypress/e2e/navegacion/teclado.cy.js) | Escape cierra la ayuda y devuelve el foco al botón de origen | 2 |  | passed | 1234 |
| [TEC-02](../../cypress/e2e/navegacion/teclado.cy.js) | Escape cierra el mapa y devuelve el foco al botón de origen | 2 |  | passed | 1120 |
| [TEC-03](../../cypress/e2e/navegacion/teclado.cy.js) | Escape cierra el currículum | 2 |  | passed | 1090 |
| [TEC-04](../../cypress/e2e/navegacion/teclado.cy.js) | Escape cierra el contacto | 2 |  | passed | 1078 |
| [TEC-05](../../cypress/e2e/navegacion/teclado.cy.js) | Tab avanza entre los controles del contacto | 2 |  | passed | 1069 |
| [TEC-06](../../cypress/e2e/navegacion/teclado.cy.js) | Enter activa el cierre de la ayuda | 2 |  | passed | 1065 |
| [TEC-07](../../cypress/e2e/navegacion/teclado.cy.js) | un atajo dentro de un diálogo no mueve la cámara | 2 |  | passed | 1051 |
| [TEC-08](../../cypress/e2e/navegacion/teclado.cy.js) | el atajo de montura no actúa con foco en la barra | 2 |  | passed | 987 |
| [TEC-09](../../cypress/e2e/navegacion/teclado.cy.js) | mantener M no alterna la montura repetidamente | 2 |  | passed | 1041 |
| [TEC-10](../../cypress/e2e/navegacion/teclado.cy.js) | mantener V no alterna la cámara repetidamente | 2 |  | passed | 1106 |
| [TEC-11](../../cypress/e2e/navegacion/teclado.cy.js) | los selectores de ajustes tienen etiquetas utilizables | 2 |  | passed | 1409 |
| [TEC-12](../../cypress/e2e/navegacion/teclado.cy.js) | una pestaña del CV se puede activar con Enter | 2 |  | passed | 1058 |
| [TEC-14](../../cypress/e2e/navegacion/teclado.cy.js) | Escape devuelve el foco al botón de mochila | 2 |  | passed | 1058 |
| [TEC-15](../../cypress/e2e/navegacion/teclado.cy.js) | Tab mantiene el foco dentro de la mochila | 2 |  | passed | 1186 |
| [TEC-16](../../cypress/e2e/navegacion/teclado.cy.js) | I no abre la mochila mientras otro diálogo está activo | 2 |  | passed | 1050 |
| [TEC-17](../../cypress/e2e/navegacion/teclado.cy.js) | el botón de cerrar permite reabrir desde el control de origen | 2 |  | passed | 1134 |
| [CAM-01](../../cypress/e2e/personaje/camara.cy.js) | la rueda acerca la cámara sin mover al personaje | 2 |  | passed | 6074 |
| [CAM-02](../../cypress/e2e/personaje/camara.cy.js) | el zoom no atraviesa su límite cercano | 2 |  | passed | 3058 |
| [CAM-03](../../cypress/e2e/personaje/camara.cy.js) | el zoom respeta su límite lejano | 2 |  | passed | 3044 |
| [CAM-04](../../cypress/e2e/personaje/camara.cy.js) | arrastrar el mundo cambia su orientación | 2 |  | passed | 6069 |
| [CAM-05](../../cypress/e2e/personaje/camara.cy.js) | cambia la orientación de la cámara mediante un botón | 2 |  | passed | 9104 |
| [INP-01](../../cypress/e2e/personaje/movimiento.cy.js) | las flechas también desplazan al personaje | 2 |  | passed | 6117 |
| [INP-02](../../cypress/e2e/personaje/movimiento.cy.js) | soltar la tecla detiene el desplazamiento | 2 |  | passed | 12226 |
| [INP-03](../../cypress/e2e/personaje/movimiento.cy.js) | perder el foco de la ventana libera las teclas de movimiento | 2 |  | passed | 12184 |
| [INP-04](../../cypress/e2e/personaje/movimiento.cy.js) | cerrar un diálogo no reanuda una tecla que se mantenía pulsada | 2 |  | passed | 12163 |
| [INP-05](../../cypress/e2e/personaje/movimiento.cy.js) | arrastrar y soltar el joystick mueve y detiene al personaje | 2 |  | passed | 12114 |
| [INP-06](../../cypress/e2e/personaje/movimiento.cy.js) | perder el foco durante el joystick no deja movimiento atascado | 2 |  | passed | 12111 |
| [INP-07](../../cypress/e2e/personaje/movimiento.cy.js) | avanza con un toque sin arrastrar el joystick | 2 |  | passed | 6142 |
| [MOV-01](../../cypress/e2e/personaje/pantallas.cy.js) | el canvas ocupa la ventana del móvil sin desbordarla | 2 |  | passed | 1166 |
| [MOV-02](../../cypress/e2e/personaje/pantallas.cy.js) | el canvas se adapta al girar la pantalla | 2 |  | passed | 1015 |
| [MOV-03](../../cypress/e2e/personaje/pantallas.cy.js) | volver a escritorio conserva el modo elegido | 2 |  | passed | 914 |
| [MOV-04](../../cypress/e2e/personaje/pantallas.cy.js) | los botones de cámara y montura son utilizables en móvil | 2 |  | passed | 1140 |
| [MOV-05](../../cypress/e2e/personaje/pantallas.cy.js) | el mapa permite elegir destino en móvil | 2 |  | passed | 1067 |
| [MOV-06](../../cypress/e2e/personaje/pantallas.cy.js) | la ayuda se puede leer y cerrar en móvil | 2 |  | passed | 1074 |
| [MOV-07](../../cypress/e2e/personaje/pantallas.cy.js) | los ajustes siguen disponibles en una pantalla estrecha | 2 |  | passed | 1196 |
| [MOV-08](../../cypress/e2e/personaje/pantallas.cy.js) | la puerta permite regresar a la plaza en móvil | 2 |  | passed | 1457 |
| [AXE-13](../../cypress/e2e/accesibilidad/entrada-movil.cy.js) | bienvenida en una pantalla estrecha | 3 |  | passed | 285 |
| [LEC-01](../../cypress/e2e/accesibilidad/lectura.cy.js) | el perfil cabe en una pantalla de 320 píxeles | 3 |  | passed | 51 |
| [LEC-02](../../cypress/e2e/accesibilidad/lectura.cy.js) | la ficha del proyecto cabe en 390 píxeles | 3 |  | passed | 241 |
| [LEC-03](../../cypress/e2e/accesibilidad/lectura.cy.js) | la mochila se abre en móvil sin desbordamiento y ofrece un cierre amplio | 3 |  | passed | 894 |
| [AXE-09](../../cypress/e2e/accesibilidad/otros-estados.cy.js) | ayuda del viajero | 3 |  | passed | 1300 |
| [AXE-10](../../cypress/e2e/accesibilidad/otros-estados.cy.js) | interior del castillo | 3 |  | passed | 1230 |
| [AXE-11](../../cypress/e2e/accesibilidad/otros-estados.cy.js) | plaza en modo nocturno | 3 |  | passed | 1188 |
| [AXE-12](../../cypress/e2e/accesibilidad/otros-estados.cy.js) | mapa en una pantalla móvil | 3 |  | passed | 1120 |
| [AXE-01](../../cypress/e2e/accesibilidad/paginas.cy.js) | bienvenida en escritorio | 3 |  | passed | 228 |
| [AXE-02](../../cypress/e2e/accesibilidad/paginas.cy.js) | perfil profesional en escritorio | 3 |  | passed | 128 |
| [AXE-03](../../cypress/e2e/accesibilidad/paginas.cy.js) | perfil profesional en móvil | 3 |  | passed | 120 |
| [AXE-04](../../cypress/e2e/accesibilidad/reino.cy.js) | exploración de la plaza | 3 |  | passed | 1239 |
| [AXE-05](../../cypress/e2e/accesibilidad/reino.cy.js) | diálogo de ajustes | 3 |  | passed | 1141 |
| [AXE-06](../../cypress/e2e/accesibilidad/reino.cy.js) | diálogo del mapa | 3 |  | passed | 1104 |
| [AXE-07](../../cypress/e2e/accesibilidad/reino.cy.js) | diálogo de contacto | 3 |  | passed | 1130 |
| [AXE-08](../../cypress/e2e/accesibilidad/reino.cy.js) | currículum del reino | 3 |  | passed | 1133 |
| [DAT-01](../../cypress/e2e/persistencia/almacenamiento.cy.js) | permite explorar si no se puede leer el almacenamiento | 3 |  | passed | 839 |
| [DAT-02](../../cypress/e2e/persistencia/almacenamiento.cy.js) | permite explorar cuando se agota la cuota de guardado | 3 |  | passed | 1083 |
| [DAT-03](../../cypress/e2e/persistencia/almacenamiento.cy.js) | descarta crónicas desconocidas y duplicadas de una visita | 3 |  | passed | 597 |
| [DAT-04](../../cypress/e2e/persistencia/almacenamiento.cy.js) | limita las coordenadas y el zoom de una visita fuera de rango | 3 |  | passed | 3020 |
| [DAT-05](../../cypress/e2e/persistencia/almacenamiento.cy.js) | ignora preferencias guardadas con una estructura incorrecta | 3 |  | passed | 351 |
| [PRV-01](../../cypress/e2e/persistencia/almacenamiento.cy.js) | permite consultar las políticas y jugar sin persistencia | 3 |  | passed | 887 |
| [PRV-02](../../cypress/e2e/persistencia/almacenamiento.cy.js) | borra solo los datos del juego y evita que reaparezcan | 3 |  | passed | 1183 |
| [REC-01](../../cypress/e2e/persistencia/fallos.cy.js) | ignora una visita con JSON corrupto | 3 |  | passed | 74 |
| [REC-02](../../cypress/e2e/persistencia/fallos.cy.js) | ignora una versión de visita no compatible | 3 |  | passed | 51 |
| [REC-03](../../cypress/e2e/persistencia/fallos.cy.js) | rechaza posiciones de visita que no son números | 3 |  | passed | 48 |
| [REC-04](../../cypress/e2e/persistencia/fallos.cy.js) | recupera valores por defecto si las preferencias están corruptas | 3 |  | passed | 462 |
| [REC-05](../../cypress/e2e/persistencia/fallos.cy.js) | limita el volumen e ignora opciones guardadas desconocidas | 3 |  | passed | 386 |
| [REC-06](../../cypress/e2e/persistencia/fallos.cy.js) | muestra una salida clara si no se descarga el mundo | 3 |  | passed | 128 |
| [REC-07](../../cypress/e2e/persistencia/fallos.cy.js) | permite entrar al perfil después de fallar el mundo | 3 |  | passed | 209 |
| [REC-08](../../cypress/e2e/persistencia/fallos.cy.js) | el recorrido profesional no descarga el módulo 3D | 3 |  | passed | 119 |
| [REC-09](../../cypress/e2e/persistencia/fallos.cy.js) | mantiene la plaza utilizable si falla el interior | 3 |  | passed | 927 |
| [REC-10](../../cypress/e2e/persistencia/fallos.cy.js) | conserva controles funcionales cuando WebGL no está disponible | 3 |  | passed | 1933 |
| [VIS-01](../../cypress/e2e/persistencia/visitas.cy.js) | conserva la noche después de recargar | 3 |  | passed | 1729 |
| [VIS-02](../../cypress/e2e/persistencia/visitas.cy.js) | conserva la vuelta al día después de recargar | 3 |  | passed | 1675 |
| [VIS-03](../../cypress/e2e/persistencia/visitas.cy.js) | restaura la montura en el exterior | 3 |  | passed | 1499 |
| [VIS-04](../../cypress/e2e/persistencia/visitas.cy.js) | continúa dentro del castillo | 3 |  | passed | 1518 |
| [VIS-05](../../cypress/e2e/persistencia/visitas.cy.js) | conserva las crónicas descubiertas | 3 |  | passed | 1768 |
| [VIS-06](../../cypress/e2e/persistencia/visitas.cy.js) | empezar de nuevo borra el progreso y la noche | 3 |  | passed | 1739 |
| [VIS-07](../../cypress/e2e/persistencia/visitas.cy.js) | conserva la disposición móvil tras recargar | 3 |  | passed | 1574 |
| [VIS-08](../../cypress/e2e/persistencia/visitas.cy.js) | conserva la preferencia de movimiento completo | 3 |  | passed | 1619 |
| [VIS-09](../../cypress/e2e/persistencia/visitas.cy.js) | conserva la calidad automática | 3 |  | passed | 1640 |
| [VIS-10](../../cypress/e2e/persistencia/visitas.cy.js) | conserva un volumen elegido por el visitante | 3 |  | passed | 1554 |
| [VIS-11](../../cypress/e2e/persistencia/visitas.cy.js) | no vuelve a activar la música silenciada | 3 |  | passed | 1373 |
| [VIS-12](../../cypress/e2e/persistencia/visitas.cy.js) | una visita guardada mantiene el acceso directo al perfil | 3 |  | passed | 1279 |
