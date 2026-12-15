import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-session";
import { db } from "@/lib/db";
import { ProfileQrCard } from "@/components/profile-qr-card";
import { CardManager } from "@/components/admin/card-manager";
import { authConfiguration } from "@/lib/security";

export default async function CardsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const driver = await db().driver.findUnique({ where: { id }, include: { cards: true } });
  if (!driver) notFound();
  const [pending, free, history] = await Promise.all([
    db().cardUpgrade.findFirst({ where: { driverId: id, status: "PREPARED" } }),
    db().physicalCard.findMany({ where: { driverId: null, kind: "NORMAL", releaseUpgradeId: { not: null } }, orderBy: { createdAt: "asc" }, take: 200 }),
    db().cardEvent.findMany({ where: { OR: [{ fromDriverId: id }, { toDriverId: id }] }, orderBy: { createdAt: "desc" }, take: 50 }),
  ]);
  const completed = await db().cardUpgrade.findMany({ where: { driverId: id, status: "COMPLETED" }, orderBy: { createdAt: "desc" }, take: 50 });
  const released = await db().physicalCard.findMany({ where: { driverId: null, kind: "NORMAL", releaseUpgradeId: { in: completed.map(upgrade => upgrade.id) } } });
  const restorable = completed.filter(upgrade => released.some(card => card.slug === upgrade.normalSlug && card.releaseUpgradeId === upgrade.id) && driver.cards.some(card => card.slug === upgrade.premiumSlug && card.kind === "PREMIUM"));
  const actionLabels: Record<string, string> = { PREPARE: "Premium preparada", RELEASE: "Normal recuperada", ASSIGN: "Tarjeta reasignada", KEEP: "Ambas tarjetas conservadas", RESTORE: "Normal reactivada; premium conservada" };
  return <>
    <div className="admin-heading"><div><span className="eyebrow">TARJETAS Y QR</span><h1>{driver.name}</h1><p>Conserva ambas tarjetas o recupera la normal después del upgrade.</p></div><Link href={`/admin/conductores/${id}/editar`} className="button button-secondary">Volver al perfil</Link></div>
    <section className="detail-card"><h2>Elige qué hacer con la normal</h2><p>Si conserva ambas tarjetas, los dos QR siguen abriendo su perfil. Solo si eliges recuperar la normal se libera su enlace para otra persona. En ese caso, todas las copias del QR también seguirán al nuevo conductor y, si era la dirección actual del perfil, esta cambiará al enlace premium.</p><p>Dirección actual: /conductor/{driver.slug}</p><p>QR principal: /conductor/{driver.qrSlug || driver.slug}</p></section>
    {pending && <><h2>Tarjeta premium preparada — compruébala antes de liberar la normal</h2><ProfileQrCard slug={driver.slug} qrSlug={pending.premiumSlug} name={driver.name} published={driver.active} /></>}
    <CardManager driverId={id} pendingId={pending?.id} premium={driver.cards.some(card => card.slug === driver.qrSlug && card.kind === "PREMIUM")} freeCards={free.map(card => card.slug)} origin={authConfiguration().origin} restorable={restorable.map(({ id, normalSlug, reference }) => ({ id, normalSlug, reference }))} />
    <section className="detail-card"><h2>Tarjetas asignadas</h2>{driver.cards.length ? <ul>{driver.cards.map(card => <li key={card.slug}>{card.kind === "PREMIUM" ? "Premium" : "Normal"}: <Link href={`/conductor/${card.slug}`} target="_blank" rel="noopener noreferrer">/conductor/{card.slug}</Link></li>)}</ul> : <p>La tarjeta actual se registrará cuando prepares su upgrade. Su QR sigue funcionando.</p>}</section>
    <section className="detail-card"><h2>Historial reciente</h2>{history.length ? <ul>{history.map(event => <li key={event.id}><strong>{actionLabels[event.action] || event.action}</strong> · {event.createdAt.toISOString()}<p>QR: {event.cardSlug} · Administrador: {event.adminId} · Referencia: {event.reference}</p></li>)}</ul> : <p>No hay operaciones registradas.</p>}</section>
  </>;
}
