# Diseño compartido de las pantallas internas

Amplía el refinamiento público anterior a administración, panel del conductor,
agenda, formularios de perfil y acceso, servicios, vehículos, fotos, calendario,
tarjetas, seguridad y reservas. Las pantallas usan las superficies y colores
Plata azul y Azul noche, con navegación de marca azul oscura.

Administración dispone de una estructura lateral compartida con la presentación
del panel de conductor. La navegación indica la sección activa, incluidos sus
subapartados. En móvil se convierte en navegación horizontal con desplazamiento
nativo. Se conserva la comprobación de sesión del layout antes de renderizar
el contenido. Incluye enlace para saltar al contenido principal.

Los formularios comparten campos legibles, foco visible, estado de error, botones
y separaciones. Las listas, agenda, colecciones y vistas de reserva usan la misma
jerarquía. Los movimientos de pulsación se limitan a controles; se desactivan con
movimiento reducido. No se añaden animaciones al trabajar con teclado.

Se sirve Manrope variable desde public/fonts, con su licencia SIL Open Font
License. Fuente: https://github.com/google/fonts/tree/main/ofl/manrope.
No hay llamadas a Google Fonts desde el navegador ni suscripciones o API de pago.
El logotipo existente mantiene su tipografía y los colores originales.

Validación local: TypeScript, ESLint y Playwright sobre los componentes reales,
montados temporalmente con datos ficticios, más la agenda de demostración.
Se verificaron 72 combinaciones (nueve vistas, cuatro tamaños, dos temas),
sin desbordamiento horizontal; abrir y cancelar edición, foco del editor,
mostrar/ocultar contraseña y movimiento reducido. Calendario usa una respuesta
simulada para consultar su estado; no se realizó un OAuth real ni se modificaron
cuentas. Se inspeccionaron capturas y se corrigió la alineación de cabecera.

El montaje temporal de revisión no forma parte del cambio publicado. La prueba
de integración de administración comprueba navegación activa en un editor real
autenticado y la existencia del destino de salto al contenido. Las operaciones
de guardado y permisos se comprueban en CI contra MySQL desechable.

No requiere migraciones. Actualiza la imagen app conservando los cinco archivos
Compose y el entorno de producción existentes. No modifica destinos de QR,
asignación de tarjetas, vigencias ni datos de conductor.
