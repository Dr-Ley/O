import Link from "next/link";
import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Nairobi Excursions",
  description: "Nairobi day visits and city stays around a Kenya safari, including the national park and arrival logistics.",
  path: "/nairobi-excursions",
  image: "/images/destinations/nairobi-national-park.jpg",
});

export default function NairobiExcursionsPage() {
  return (
    <SpecialistPage
      title="The city before and after the safari."
      text="Airport timing, a city hotel, and day visits such as Nairobi National Park can be added without turning the safari into a city tour."
      image="/images/destinations/nairobi-national-park.jpg"
      alt="Wildlife in Nairobi National Park"
      crumb="Nairobi excursions"
      enquiryTitle="Nairobi excursion"
      faqs={[
        { question: "Is Nairobi National Park a full safari day?", answer: "It is a half-day or day visit from the city. It does not replace the Maasai Mara or Amboseli." },
        { question: "Do you arrange airport transfers?", answer: "Yes. JKIA and Wilson transfers are quoted with the itinerary. See the airport transfers page for how they are arranged." },
      ]}
    >
      <SectionHeading title="What we usually add" description="An arrival night, a departure day room, or a park visit if the flight times allow." />
      <p>
        <Link href="/destinations/nairobi" className="text-forest">Nairobi destination notes</Link>
        {" · "}
        <Link href="/airport-transfers" className="text-forest">Airport transfers</Link>
      </p>
    </SpecialistPage>
  );
}
