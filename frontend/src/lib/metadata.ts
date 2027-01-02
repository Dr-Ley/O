import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export function pageMeta({
  title,
  description,
  path,
  image = "/images/logo/AHA_logo.png",
  absolute = false,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absolute?: boolean;
  keywords?: string[];
}): Metadata {
  const url = `${SITE.domain}${path}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    keywords,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_GB",
      images: [
        {
          url: image,
          width: 1200,
          height: 800,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
