import Link from "next/link";
import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Mount Kenya Climbing",
  description: "Mount Kenya walking routes toward Point Lenana. Technical peaks are a different arrangement.",
  path: "/mount-kenya",
  image: "/images/destinations/mount-kenya.jpg",
});

export default function MountKenyaPage() {
  return (
    <SpecialistPage
      title="A trekking mountain, not a summit for every visitor."
      text="Sirimon, Chogoria and Naro Moru are the usual walking routes toward Point Lenana. Batian and Nelion need a technical climbing arrangement."
      image="/images/destinations/mount-kenya.jpg"
      alt="Mount Kenya"
      crumb="Mount Kenya"
      enquiryTitle="Mount Kenya trek"
      faqs={[
        { question: "Do we summit Batian?", answer: "Most walking itineraries aim for Point Lenana. The technical peaks need a different arrangement and are not included by default." },
        { question: "Is every route suitable for everyone?", answer: "No. Altitude, walking days and weather matter. We match the route to the group." },
      ]}
    >
      <SectionHeading title="Walking itineraries" description="The published outline is a Sirimon ascent and Chogoria descent. Other routes are quoted when the dates and fitness are known." />
      <p>
        <Link href="/destinations/mount-kenya" className="text-forest">Mount Kenya notes</Link>
        {" · "}
        <Link href="/safaris/5-day-mount-kenya-sirimon-chogoria" className="text-forest">5-day Sirimon-Chogoria</Link>
      </p>
    </SpecialistPage>
  );
}
