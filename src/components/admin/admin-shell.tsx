import Link from "next/link";
import { AdminNav } from "./admin-nav";
import { LogoutButton } from "./logout-button";

export function AdminShell({ name, children }: { name: string; children: React.ReactNode }) {
  return <div className="admin-shell workspace-shell">
    <a className="skip-link" href="#admin-contenido">Saltar al contenido</a>
    <aside className="workspace-sidebar">
      <Link className="portal-brand" href="/admin">dc<span>.</span><small>DRIVER CONNECT</small></Link>
      <p className="workspace-role">Administración</p>
      <AdminNav />
      <div className="workspace-sidebar-note">Perfiles, tarjetas y reservas.<br />Tu comunidad en un solo lugar.</div>
    </aside>
    <div className="workspace-content">
      <header className="admin-header">
        <span className="workspace-context">Tu espacio de administración</span>
        <div className="admin-identity"><span className="workspace-account"><span className="portal-avatar" aria-hidden="true">{name.split(/\s+/).slice(0, 2).map(part => part[0]).join("")}</span><strong>{name}</strong></span><LogoutButton /></div>
      </header>
      <main className="admin-main" id="admin-contenido">{children}</main>
      <footer className="admin-footer">Driver Connect · Administración</footer>
    </div>
  </div>;
}
