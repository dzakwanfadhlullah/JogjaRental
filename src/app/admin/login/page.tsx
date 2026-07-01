import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import type { SearchParams } from "@/types/common";

export const metadata = { title: "Admin Login", robots: { index: false, follow: false } };

export default async function AdminLogin({ searchParams }: { searchParams: SearchParams }) {
  if (await isAdmin()) redirect("/admin");
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-5">
      <form action="/api/admin/login" method="post" className="w-full max-w-[420px] border border-[var(--line)] bg-white p-8">
        <p className="display-label text-[40px]">JR</p>
        <h1 className="mt-12 text-[28px] tracking-[-0.04em]">Admin Login</h1>
        <label htmlFor="password" className="mt-8 block text-[12px] text-[var(--muted)]">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-2 h-12 w-full border border-[var(--line)] px-4 outline-none focus:border-[var(--text)]" />
        {params.error && <p className="mt-2 text-[12px] text-[var(--accent)]">Password tidak sesuai atau belum dikonfigurasi.</p>}
        <button className="mt-4 h-12 w-full bg-[var(--text)] text-white">Masuk →</button>
      </form>
    </main>
  );
}
