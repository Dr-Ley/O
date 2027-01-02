import { CustomSafariForm } from "@/components/forms/CustomSafariForm";
import { CatalogHero, catalogFontClass } from "@/components/shared/CatalogHero";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Plan a Custom Safari",
  description:
    "Build a private Kenya or Tanzania safari request: dates, destinations, style, vehicle and accommodation.",
  path: "/plan-safari",
});

export default function PlanSafariPage() {
  return (
    <div className={`${catalogFontClass()} bg-white`}>
      <CatalogHero
        title="Tell us the trip. We will shape the rest."
        text="Six short steps, review then submit. Your request goes to African Home Adventure Safaris. We respond within 2 hours."
        image="/images/wildlife/zebras.png"
        alt="Zebras on the move"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <CustomSafariForm />
      </section>
    </div>
  );
}
