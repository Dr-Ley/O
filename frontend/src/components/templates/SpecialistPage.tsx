import { BookingEnquiryPanel } from "@/components/booking/BookingEnquiryPanel";
import { EnquiryPageGrid } from "@/components/booking/EnquiryPageGrid";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { FaqItem } from "@/types";
import type { ReactNode } from "react";

export function SpecialistPage({
  title,
  text,
  image,
  alt,
  crumb,
  children,
  faqs,
  enquiryTitle,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
  crumb: string;
  children: ReactNode;
  faqs: FaqItem[];
  enquiryTitle: string;
}) {
  return (
    <div className="bg-white">
      <PageHero title={title} text={text} image={image} alt={alt} />
      <Container className="py-10 pb-28 lg:pb-16">
        <EnquiryPageGrid
          sidebar={<BookingEnquiryPanel packageTitle={enquiryTitle} enquiryType={crumb} />}
        >
          <div className="space-y-12">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />
            {children}
            <section>
              <SectionHeading title="Questions we hear first" />
              <div className="mt-6">
                <FAQAccordion items={faqs} />
              </div>
            </section>
            <SectionHeading title="Ask for a quotation" description="Tell us your dates and who is travelling. This is a request, not a booking." />
          </div>
        </EnquiryPageGrid>
      </Container>
      <MobileStickyCTA href="#enquiry" label="Enquire" />
    </div>
  );
}
