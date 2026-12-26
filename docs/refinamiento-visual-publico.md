# Refinamiento del perfil público

Alcance: portada de muestra y perfiles públicos, conservando datos, enlaces,
idiomas y los temas Plata azul y Azul noche. Administración y formularios
mantienen su diseño actual. No hay cambios de base de datos ni migraciones.

La composición existente se refina, sin sustituir la identidad de la marca.
En escritorio la fotografía acompaña al mensaje; en móvil tiene su propio
espacio antes del texto. Los servicios usan una columna legible en teléfonos,
y los vehículos muestran foto y datos separados. Las imágenes siguen usando
el ajuste completo existente y los servicios conservan su ampliación.

El recorrido conserva presentación, servicios, vehículos, galería cuando existe,
biografía y contacto. El vehículo es el foco fotográfico. La animación nativa de
scroll desplaza suavemente la portada solo en escritorio compatible; el texto
permanece estático. No se intercepta el desplazamiento ni se oculta contenido.
Con movimiento reducido se presenta la composición estática.

La barra de contacto aparece cuando los botones principales ya quedaron por
encima del área visible. Un IntersectionObserver evita cálculos en cada evento
de scroll. Los estados de pulsación y foco responden sin bloquear la navegación.

Guías utilizadas: Taste para jerarquía; Impeccable para legibilidad, espaciado y
estados; Emil Kowalski para interacción; Scroll Craft para el ritmo y el
movimiento de portada, adaptado a un refinamiento del sitio existente. No se
añaden bibliotecas, medios generados ni servicios de pago.

Validación local: TypeScript y ESLint; detector Impeccable sin hallazgos;
alineación de escritorio sin hallazgos; Playwright en 320, 390, 768 y 1440 px,
ambos temas, sin desbordamiento ni imágenes de muestra fallidas; cambio de
idioma, enlace a contacto, barra contextual y movimiento reducido. Capturas en
output/playwright (no se publican como recursos del sitio).

Las pruebas visuales usan el perfil de muestra. No sustituyen una prueba táctil
en un teléfono físico ni una prueba de reserva real. No se modificaron cuentas
ni tarjetas de producción durante esta revisión.
