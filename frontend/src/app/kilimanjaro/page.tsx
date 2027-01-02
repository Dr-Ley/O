import Link from "next/link";
import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Kilimanjaro Climbing Tours",
  description: "Kilimanjaro route choice, acclimatisation and a qualified mountain crew. Not every route suits every walker.",
  path: "/kilimanjaro",
  image: "/images/safari/kilimanjaro.jpg",
});

export default function KilimanjaroPage() {
  return (
    <SpecialistPage
      title="Choose the Kilimanjaro route before the date."
      text="Marangu, Machame and Lemosho are different climbs. A summit attempt is not a game drive, and not every route suits every walker."
      image="/images/safari/kilimanjaro.jpg"
      alt="Mount Kilimanjaro"
      crumb="Kilimanjaro"
      enquiryTitle="Kilimanjaro climb"
      faqs={[
        { question: "Is every Kilimanjaro route suitable for everyone?", answer: "No. Fitness, acclimatisation days and the chosen route matter. We match the itinerary to the walker and a qualified local mountain crew." },
        { question: "Can we combine Kilimanjaro with a safari?", answer: "Yes, if the days allow recovery. The climb is planned separately from the game-drive itinerary." },
      ]}
    >
      <SectionHeading title="Routes we arrange" description="Published outlines include Machame and Marangu. Other routes are quoted after we know the walking experience in the group." />
      <p className="leading-relaxed text-charcoal/75">
        <Link href="/destinations/kilimanjaro" className="text-forest">Read the Kilimanjaro destination notes</Link>
        {" · "}
        <Link href="/safaris/7-day-kilimanjaro-machame" className="text-forest">7-day Machame</Link>
        {" · "}
        <Link href="/safaris/6-day-kilimanjaro-marangu" className="text-forest">6-day Marangu</Link>
      </p>
    </SpecialistPage>
  );
}
