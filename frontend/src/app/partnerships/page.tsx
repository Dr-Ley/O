import { PartnershipForm } from "@/components/forms/LocalForms";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Safari Ground-Handling Partnerships",
  description:
    "Vehicle supply, driver-guides, accommodation coordination and group logistics for operators sending guests to Kenya and Tanzania.",
  path: "/partnerships",
});

const services = [
  ["Vehicle supply", "Private 4x4s and, where suitable, minivans, allocated to your series or to a single FIT booking."],
  ["Driver-guide coordination", "Guides briefed on your itinerary, not a different one rewritten on the morning of arrival."],
  ["Itinerary support", "A local read on driving days, park timing and where a plan is too tight."],
  ["Accommodation coordination", "Holds and amendments with the camps you have already chosen, or suggestions if you want them."],
  ["Group logistics", "Multiple vehicles, rooming lists and the unglamorous timing of lunch stops."],
  ["Custom requests", "Something that is not on this list. Describe it in the form and we will say whether we can do it."],
];

export default function PartnershipsPage() {
  return (
    <div className={`${catalogFontClass()} bg-white`}>
      <CatalogHero
        title="Your local safari ground-handling partner"
        text="Vehicles, guides, beds and the hours between them, from a Nairobi and Arusha desk."
        image="/images/vehicles/landcruiser1.png"
        alt="Safari Land Cruiser on an open road"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <p className="max-w-2xl text-lg text-charcoal/75">
          For tour operators who need a Nairobi and Arusha desk, not another consumer brochure. The work is vehicles, guides, beds and the hours between them.
        </p>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {services.map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-charcoal/5 p-6">
              <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{text}</p>
            </article>
          ))}
        </div>
        <section className="mt-14 grid gap-10 border-t border-charcoal/10 pt-10 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Discuss a Safari Partnership</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
              Tell us the season, the group size and whether you need Kenya, Tanzania or both. Sending the form does not open a trade account.
            </p>
          </div>
          <PartnershipForm />
        </section>
      </section>
    </div>
  );
}
