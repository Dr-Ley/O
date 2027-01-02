import Link from "next/link";
import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Honeymoon Safaris in Kenya and Tanzania",
  description: "Private honeymoon safaris with quieter camps, a dedicated vehicle and an optional beach finish.",
  path: "/honeymoon-safaris",
  image: "/images/accommodation/luxury-tent.jpg",
});

export default function HoneymoonSafarisPage() {
  return (
    <SpecialistPage
      title="A honeymoon safari at your pace."
      text="Private vehicle, a stay style chosen for two, and time that is not shared with a joining group unless you ask for that."
      image="/images/accommodation/luxury-tent.jpg"
      alt="Luxury tent interior"
      crumb="Honeymoon safaris"
      enquiryTitle="Honeymoon safari"
      faqs={[
        { question: "Do you have a fixed honeymoon package price?", answer: "No. We quote the routing, stay and dates. A beach finish is added only if you want it." },
        { question: "Which stays suit a honeymoon?", answer: "Often a tented camp or a coast villa. The named property is confirmed on the quotation." },
      ]}
    >
      <SectionHeading title="Where honeymoon trips usually go" description="Maasai Mara, Amboseli, a Tanzania circuit, then Diani or Zanzibar if you want the coast." />
      <p>
        <Link href="/safaris" className="text-forest">Browse safari outlines</Link>
        {" · "}
        <Link href="/accommodations" className="text-forest">Partner stays</Link>
      </p>
    </SpecialistPage>
  );
}
