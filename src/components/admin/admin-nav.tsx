"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "../icon";

export function AdminNav() {
  const pathname = usePathname();
  const items = [
    { href: "/admin", label: "Resumen", icon: "grid" },
    { href: "/admin/conductores", label: "Conductores", icon: "user" },
    { href: "/admin/reservas", label: "Reservas", icon: "calendar" },
  ];
  return <nav className="portal-nav admin-nav" aria-label="Administración">
    {items.map(item => <Link key={item.href} href={item.href}
      aria-current={(pathname === item.href || item.href !== "/admin" && pathname.startsWith(`${item.href}/`)) ? "page" : undefined}>
      <Icon name={item.icon} /><span>{item.label}</span>
    </Link>)}
  </nav>;
}
