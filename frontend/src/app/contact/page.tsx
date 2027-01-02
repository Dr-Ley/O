import Link from "next/link";
import { EnquiryPageGrid } from "@/components/booking/EnquiryPageGrid";
import { ContactForm } from "@/components/forms/LocalForms";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { SITE, WHATSAPP_GENERAL } from "@/lib/constants";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Contact African Home Adventure Safaris",
  description: "Email, phone and WhatsApp for African Home Adventure Safaris in Nairobi, plus a safari enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className={`${catalogFontClass()} bg-white`}>
      <CatalogHero
        title="Contact"
        text="Email, phone or WhatsApp the Nairobi desk, or send a safari enquiry. We aim to reply within 2 hours."
        image="/images/destinations/maasai-mara.png"
        alt="Elephants at sunset on the Maasai Mara"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <EnquiryPageGrid
          sidebar={
            <div className="rounded-2xl bg-charcoal/5 p-6">
              <ContactForm />
            </div>
          }
        >
          <div className="space-y-4">
            <p><a className="text-forest underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p><a className="text-forest underline" href={`tel:${SITE.phoneTel}`}>{SITE.phoneTel}</a></p>
            <p><a className="text-forest underline" href={WHATSAPP_GENERAL}>WhatsApp {SITE.whatsapp}</a></p>
            <p>{SITE.location}</p>
            <Link href="/plan-safari" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-bold text-white">Start a safari enquiry</Link>
          </div>
        </EnquiryPageGrid>
      </section>
    </div>
  );
}
