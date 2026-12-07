import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminUser } from "@/lib/auth";
import { getUnreadCount } from "@/lib/actions/messages";

export const metadata: Metadata = {
  title: "Yönetim Paneli",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/giris");
  const unreadCount = await getUnreadCount();

  return (
    <AdminShell unreadCount={unreadCount} userEmail={user.email ?? ""}>
      {children}
    </AdminShell>
  );
}
