import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Nairobi Airport Transfers",
  description: "JKIA and Wilson Airport transfers for Kenya safari arrivals and departures. This page is not the fly-in safari catalogue.",
  path: "/airport-transfers",
  image: "/images/vehicles/land-cruiser.jpg",
});

export default function AirportTransfersPage() {
  return (
    <SpecialistPage
      title="Airport transfers, timed to the flight."
      text="JKIA arrivals and Wilson connections are quoted with the safari or as a standalone transfer. Fly-in safaris are a different product."
      image="/images/vehicles/land-cruiser.jpg"
      alt="Safari vehicle used for transfers and park roads"
      crumb="Airport transfers"
      enquiryTitle="Airport transfer"
      faqs={[
        { question: "Is this the same as a fly-in safari?", answer: "No. A transfer meets you at JKIA or Wilson. A fly-in safari uses light aircraft to a park airstrip, then a vehicle for the game drives." },
        { question: "Do you wait if the flight is delayed?", answer: "Share the flight number. Waiting time is confirmed on the quotation." },
      ]}
    >
      <SectionHeading title="What we need" description="Flight number, arrival or departure time, hotel or first safari stop, and the number of passengers and bags." />
    </SpecialistPage>
  );
}
