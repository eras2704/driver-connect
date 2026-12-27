import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-session";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = { title: "Administración | Driver Connect", description: "Gestiona los perfiles de conductores de Driver Connect.", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return <AdminShell name={admin.name}>{children}</AdminShell>;
}
