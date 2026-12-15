# Recuperar tarjetas normales por upgrade a premium

En Administración → Conductores → Tarjetas y upgrade:

1. Abrir el conductor original y registrar la referencia del upgrade.
2. Pulsar Preparar tarjeta premium. Se crea un enlace y QR premium que ya
   dirigen al mismo perfil. El QR normal continúa funcionando en esta etapa.
3. Imprimir/grabar y probar QR y NFC premium con el perfil publicado.
4. Elegir qué sucede con la normal. Con **Conservar ambas tarjetas**, confirmar
   que el conductor la conserva: ambos QR siguen abriendo su perfil y la normal
   no queda disponible para otra persona. Con **Recuperar para reutilizar**,
   recuperar físicamente la normal y confirmarlo antes de completar el upgrade.
   En este último caso queda libre y su enlace deja de mostrar el perfil anterior.
5. Abrir Tarjetas y upgrade del siguiente conductor. Elegir la tarjeta libre,
   copiar el enlace mostrado para regrabar el NFC, registrar la entrega y
   confirmar la regrabación. Su QR principal de descarga será el de esa tarjeta.
6. Escanear el QR impreso y probar el NFC antes de entregar la tarjeta.

Solo se pueden reutilizar normales recuperadas por un upgrade completado.
No se permite liberar tarjetas premium mediante este flujo. Una tarjeta tiene
un único propietario; las operaciones administrativas y las reservas de
direcciones se serializan en una transacción. Reintentar una petición con el
mismo identificador no duplica el upgrade ni la asignación. Se exige sesión de
administración y origen válido. Cada operación registra actor, fecha, QR,
referencia y perfiles involucrados. No hay API para borrar el historial. Los formularios de reserva llevan una firma
ligada al perfil y al enlace. Un formulario antiguo sin firma o con firma del
anterior conductor se rechaza si el QR ya pertenece a otro perfil; se pide abrir
el perfil otra vez antes de reservar.

## Los enlaces que ya están impresos

Los QR anteriores contienen /conductor/{direccion}. No se modifica el sticker:
se libera y reasigna exclusivamente esa dirección. Si era también la dirección
actual del perfil original, su dirección actual cambia al enlace premium solo
si se recupera para reutilizar. Al conservar ambas, esa dirección se mantiene.
Todas las copias, fotos y marcadores del enlace recuperado
abrirán al nuevo conductor después de reasignarlo. Esto se explica y confirma
en administración. No es posible que la misma URL distinga un sticker de una copia.

Los demás enlaces históricos se conservan en su perfil. El ID del conductor,
reservas y enlaces privados, credenciales, fotos, vehículos, servicios, calendario
y fechas de suscripción no se transfieren ni se reinician. Una reasignación no
publica ni activa un perfil: un borrador o servicio vencido sigue sin ser público.

No se registra ni reasigna automáticamente ninguna tarjeta existente durante la
migración. Las tarjetas actuales se registran como normales únicamente al iniciar
su upgrade. Para tarjetas premium anteriores no registradas, administración debe
comprobar físicamente que la tarjeta a recuperar sea normal antes de iniciar.

## Reactivar una normal después de un upgrade anterior

Si el conductor conserva físicamente la normal, abrir sus **Tarjetas y upgrade**
y usar **Reactivar normal y mantener premium**. Confirmar su posesión y que no
se entregó a otra persona. La opción solo aparece si la normal sigue libre por
ese upgrade y la premium continúa asignada al conductor. El servidor vuelve a
comprobarlo dentro de la transacción; no permite recuperar una tarjeta asignada
después, aunque un segundo upgrade la haya liberado de nuevo.

Ambos QR vuelven a abrir el mismo perfil. La premium continúa como QR principal;
no cambian la dirección actual, las reservas ni las fechas de suscripción. Se
registra la reactivación en el historial. Esta mejora no requiere otra migración
si ya está aplicada 20261025000000_reusable_cards.

## Despliegue de la base de tarjetas

Se requiere la migración aditiva 20261025000000_reusable_cards, que crea cuatro
tablas y un registro de bloqueo. No modifica los perfiles ni los enlaces actuales.
Respaldar base y fotos, construir app y migrate secuencialmente y ejecutar migrate
antes de activar la nueva app, con los cinco archivos Compose existentes. No
ejecutar integración contra producción: sus datos deben ser desechables de CI.

El verificador de enlaces sigue detectando cambios de destino. Tomar el snapshot
inmediatamente antes del despliegue y comparar después sin operaciones de tarjetas
entre ambas capturas. Un snapshot anterior a una reasignación deliberada debe
avisar del cambio; no se debe omitir esa alerta sin revisar el historial.
