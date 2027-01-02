import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Balloon Safaris in the Maasai Mara",
  description: "Hot-air balloon flights over the Maasai Mara are supplier-confirmed extras, not included in the safari unless the quotation says so.",
  path: "/balloon-safaris",
  image: "/images/safari/balloon-safari-over-zebra-in-mara.png",
});

export default function BalloonSafarisPage() {
  return (
    <SpecialistPage
      title="A balloon flight is an optional extra."
      text="Dawn balloon flights depend on weather, the operator and the camp location. They are not included in a safari unless your quotation lists them."
      image="/images/safari/balloon-safari-over-zebra-in-mara.png"
      alt="Balloon over the Maasai Mara"
      crumb="Balloon safaris"
      enquiryTitle="Balloon safari extra"
      faqs={[
        { question: "Is the balloon included in the Mara safari?", answer: "No. It is a supplier-confirmed extra. We add it only when you ask and the operator can hold a place." },
        { question: "Does the flight replace a game drive?", answer: "No. A vehicle still collects you after landing, and the rest of the day follows the safari plan." },
      ]}
    >
      <SectionHeading title="How it is quoted" description="Tell us the Mara dates. We check the operator calendar and add the flight as a separate line if it is available." />
    </SpecialistPage>
  );
}
