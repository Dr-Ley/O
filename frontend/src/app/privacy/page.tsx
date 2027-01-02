import { Container } from "@/components/shared/Container";
import { pageMeta } from "@/lib/metadata";
import { SITE } from "@/lib/constants";

export const metadata = pageMeta({
  title: "Privacy",
  description: "How African Home Adventure Safaris handles safari enquiry forms.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container className="prose-custom max-w-3xl py-14">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Privacy</h1>
      <p className="mt-4 leading-relaxed text-charcoal/75">
        Enquiry forms on this site are stored and emailed to African Home Adventure Safaris so the desk can reply. A form does not create a booking. We ask for a privacy acknowledgement before a safari, stay, contact, vehicle or planner request is sent. Marketing notes and WhatsApp replies are separate choices. We do not ask for passport numbers on these forms.
      </p>
      <p className="mt-4 leading-relaxed text-charcoal/75">
        Each saved enquiry receives a reference. If email delivery fails, the lead is still stored so the desk can follow up. You can write to {SITE.email} to ask what we hold about an enquiry.
      </p>
      <p className="mt-4 leading-relaxed text-charcoal/75">The map tiles are loaded from OpenStreetMap.</p>
    </Container>
  );
}
