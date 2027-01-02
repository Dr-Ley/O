import type { Metadata } from "next";
import { StayAdminPanel } from "@/components/admin/StayAdminPanel";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Accommodation admin",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE.domain}/admin/accommodations` },
};

export default function AdminAccommodationsPage() {
  return <StayAdminPanel />;
}
