import React from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import { getSession } from "@/lib/auth";

/**
 * Defense in depth: proxy.ts is the first gate, but every /admin render also
 * verifies the signed session on the server. Client checks are UX only.
 */
export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await connection();
  const session = await getSession();

  if (!session) {
    redirect("/account/login?next=/admin/dashboard");
  }
  if (session.role !== "admin") {
    redirect("/access-denied");
  }

  return (
    <div data-admin-shell>
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
