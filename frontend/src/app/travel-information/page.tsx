import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Kenya and Tanzania Travel Information",
  description: "Visa notes, seasons, packing and safari planning information for Kenya and Tanzania.",
  path: "/travel-information",
  image: "/images/safari/immigration.jpg",
});

export default function TravelInformationPage() {
  return (
    <SpecialistPage
      title="Travel information, without the outdated extras."
      text="Entry rules, seasons and packing change. We confirm the current requirements for your nationality before you travel."
      image="/images/safari/immigration.jpg"
      alt="Travel documents and planning"
      crumb="Travel information"
      enquiryTitle="Travel information question"
      faqs={[
        { question: "Do Kenya and Tanzania use the same visa?", answer: "No. Combined itineraries need the entry rules for both countries checked for your nationality." },
        { question: "When is the best safari season?", answer: "June to October is the dry window many travellers ask for. Wildlife is present in other months too. Migration river activity is seasonal and never guaranteed." },
      ]}
    >
      <section className="grid gap-6 md:grid-cols-2">
        <SectionHeading title="Seasons" description="Long rains usually fall around April and May. Some camps close. We say so before you travel." />
        <SectionHeading title="What to pack" description="Neutral clothing, a warm layer for early drives, sun protection, and a soft bag if any sector is by light aircraft." />
      </section>
    </SpecialistPage>
  );
}
