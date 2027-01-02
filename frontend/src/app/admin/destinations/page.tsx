import type { Metadata } from "next";
import { DestinationAdminPanel } from "@/components/admin/DestinationAdminPanel";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Destination admin",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE.domain}/admin/destinations` },
};

export default function AdminDestinationsPage() {
  return <DestinationAdminPanel />;
}
