import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE.domain}/admin` },
};

export default function AdminPage() {
  return <AdminPanel />;
}
