import { SpecialistPage } from "@/components/templates/SpecialistPage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Cultural Tours in Kenya",
  description: "Village visits and cultural days arranged as optional extras beside a Kenya safari, confirmed on the quotation.",
  path: "/cultural-tours",
  image: "/images/safari/maasai_village.png",
});

export default function CulturalToursPage() {
  return (
    <SpecialistPage
      title="A cultural visit, arranged with care."
      text="Village visits are optional extras. They are confirmed with the community and named on the quotation, not added automatically to every safari."
      image="/images/safari/maasai_village.png"
      alt="Village visit setting used to illustrate a cultural extra"
      crumb="Cultural tours"
      enquiryTitle="Cultural visit"
      faqs={[
        { question: "Is a village visit included in the safari price?", answer: "No, unless the quotation says it is included. We confirm timing, cost and whether the visit fits the game-drive day." },
        { question: "Can we visit on a Mara safari?", answer: "Often yes, on a quieter afternoon. The visit is never a substitute for the reserve or conservancy fees." },
      ]}
    >
      <SectionHeading title="How a visit is planned" description="Tell us if culture is a priority. We then check timing against park hours and the stay location." />
    </SpecialistPage>
  );
}
