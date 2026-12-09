// app/admin/enquetes/page.tsx — lecture des réponses aux enquêtes.
export const dynamic = "force-dynamic";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminCookieValue } from "@/lib/server/adminAuth";
import AdminEnquetesClient from "./AdminEnquetesClient";

export default async function AdminEnquetesPage() {
  const cookieStore = await cookies();
  if (!verifyAdminCookieValue(cookieStore.get("admin-auth")?.value)) {
    redirect("/admin");
  }
  return <AdminEnquetesClient />;
}
