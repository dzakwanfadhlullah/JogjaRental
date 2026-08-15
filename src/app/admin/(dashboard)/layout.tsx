import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <div className="grid min-h-screen grid-cols-1 bg-[var(--bg)] md:grid-cols-[220px_minmax(0,1fr)]">
      <AdminSidebar />
      <main className="min-w-0 p-5 sm:p-8 md:p-12">{children}</main>
    </div>
  );
}
