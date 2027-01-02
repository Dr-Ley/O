import type { SafariPackage } from "@/types";

export function packageStatus(safariPackage: SafariPackage) {
  return safariPackage.status ?? "active";
}

export function isPublicPackage(safariPackage: SafariPackage) {
  const status = packageStatus(safariPackage);
  return status === "active" || status === "seasonal" || status === "enquiry-only";
}
