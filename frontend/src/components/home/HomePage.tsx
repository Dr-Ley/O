
import Image from "next/image";
import Link from "next/link";
import { Compass, ShieldCheck, Share2, Users, ArrowRight, ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SafariPackageCard } from "@/components/safari/SafariPackageCard";
import { DestinationBand } from "@/components/home/DestinationBand";
import type { Destination, SafariPackage } from "@/types";
import { trustStats, whyTravel } from "@/data/site-content";
import { SITE, WHATSAPP_GENERAL } from "@/lib/constants";
import ScrollReplayVideo from "@/components/layout/ScrollReplayVideo";

const featuredSlugs = [
  "3-day-maasai-mara-safari",
  "4-day-maasai-mara-safari-nairobi",
  "5-day-lake-nakuru-naivasha-maasai-mara",
  "6-day-ngorongoro-serengeti-maasai-mara",
];

const icons = [ShieldCheck, Compass, Share2, Users];

export function HomePage({ packages, destinations }: { packages: SafariPackage[]; destinations: Destination[] }) {
  const featured = featuredSlugs
    .map((slug) => packages.find((item) => item.slug === slug))
    .filter((item): item is SafariPackage => item !== undefined);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[88svh] overflow-hidden bg-forest text-white">
        <Image
          src="/images/hero/main_hero.png"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero/main_hero.png"
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,17,0.82)_0%,rgba(10,25,17,0.58)_48%,rgba(10,25,17,0.12)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,25,17,0.68)_0%,transparent_55%)]" />

        <Container className="relative flex min-h-[88svh] flex-col justify-center py-20 md:py-24">
          <div className="max-w-3xl">
            <h1 className="max-w-3xl font-hero text-5xl leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Discover East Africa,
              <span className="block text-[#dfc58e] italic">
                Your Way.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Private Kenya and Tanzania safaris, unforgettable wildlife
              experiences and customised African adventures, thoughtfully
              planned around you.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/plan-safari" variant="light">
                Plan Your Safari
              </ButtonLink>
              <ButtonLink href="/safaris" variant="outline">
                Explore Safaris
              </ButtonLink>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-xs tracking-wide text-white/75">
              <span>Private safari experiences</span>
              <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
              <span>Kenya & Tanzania</span>
              <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
              <span>Tailor-made itineraries</span>
            </div>
          </div>

          <a
            href="#discover"
            aria-label="Scroll to discover destinations"
            className="absolute bottom-8 right-5 hidden items-center gap-3 text-sm font-bold text-white/70 transition-colors hover:text-white md:flex motion-reduce:transition-none"
          >
            Discover more
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </Container>
      </section>

      {/* TRUST STATISTICS */}
      <section
        id="discover"
        className="border-b border-[#ddd1b8] bg-sand"
        aria-label="Safari information"
      >
        <Container className="grid grid-cols-2 gap-x-6 gap-y-7 py-9 md:py-11 lg:grid-cols-4">
          {trustStats.map((stat) => (
            <div
              key={stat.label}
              className="border-l border-[#c8b994] pl-4 md:pl-6"
            >
              <p className="text-4xl font-extrabold leading-none tracking-tight text-forest md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 max-w-[180px] text-xs leading-relaxed text-charcoal/70 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </Container>
      </section>

      {/* DESTINATIONS */}
      <DestinationBand
        title="Explore Kenya"
        text="From the Mara's big cats to Diani's white sands, discover the landscapes and wildlife that make Kenya unforgettable."
        country="Kenya"
        destinations={destinations}
      />

      <DestinationBand
        title="Explore Tanzania"
        text="Experience the sweeping Serengeti plains, the remarkable Ngorongoro Crater and Tanzania's extraordinary wildlife."
        country="Tanzania"
        destinations={destinations}
        tone="white"
      />

      {/* FEATURED SAFARIS */}
      <section className="bg-[#f3efe4] py-20 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionHeading
                title="Featured Safari Packages"
                description="Explore carefully designed itineraries showcasing East Africa's wildlife and landscapes. Every journey can be refined to suit your travel plans."
              />
            </div>

            <Link
              href="/safaris"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-[#7a6030] motion-reduce:transition-none"
            >
              View all safaris
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
              {featured.map((item) => (
                <SafariPackageCard
                  key={item.id}
                  safariPackage={item}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-charcoal/65">
              Explore our safari collection to discover available itineraries.
            </p>
          )}

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#d9cdb6] bg-white p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                Have something different in mind?
              </h3>
              <p className="mt-2 text-sm text-charcoal/70">
                Tell us what you would like to experience and we will help
                shape your itinerary.
              </p>
            </div>
            <ButtonLink href="/plan-safari">
              Create Your Own Safari
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* KENYA + TANZANIA */}
      <section className="bg-cream py-20 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/destinations/mt_kilimanjaro_destination.png"
              alt="Giraffe beside an acacia tree at sunset"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
            <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-sm font-bold text-forest">
              Kenya and Tanzania
            </span>
          </div>

          <div className="max-w-xl">
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-forest md:text-5xl">
              Kenya and Tanzania, one seamless journey.
            </h2>

            <p className="mt-5 leading-relaxed text-charcoal/75">
              Cross the border from the Maasai Mara into the Serengeti and
              descend into the Ngorongoro Crater — one itinerary, one ground
              team, and an extraordinary journey through two remarkable safari
              destinations. We coordinate park fees, flights and transfers on
              both sides.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/safaris?type=Combined">
                View Combined Itineraries
              </ButtonLink>
              <ButtonLink href="/plan-safari" variant="outlineDark">
                Request Quotation
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* BUSH TO BEACH */}
      <section className="bg-white py-20 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 max-w-xl lg:order-1">
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-forest md:text-5xl">
              Safari and Diani Beach
            </h2>

            <p className="mt-5 leading-relaxed text-charcoal/75">
              Trade the savannah for the Indian Ocean. Pair the Maasai Mara
              with three or four nights on Diani's white-sand beach. Travel
              overland through Tsavo or take a short domestic flight to
              Ukunda.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/kenya-diani-beach">
                Explore 7–10 Day Combos
              </ButtonLink>
              <ButtonLink href="/fly-in-safaris" variant="outlineDark">
                Fly-in Options
              </ButtonLink>
            </div>
          </div>

          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-xl lg:order-2">
            <Image
              src="/images/destinations/diani.jpg"
              alt="Tropical beach at sunrise, illustrating a Diani coast finish"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Container>
      </section>

      {/* SPECIALIST SAFARIS */}
      <section className="bg-[#f3efe4] py-20 md:py-24">
        <Container>
          <SectionHeading
            title="Specialist Safaris"
            description="Discover experiences designed around the way you want to explore East Africa."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Specialist
              href="/fly-in-safaris"
              image="/images/vehicles/flightsheader.png"
              alt="Acacia tree on open savannah at sunset"
              title="Skip the Road, Keep the Wild"
              text="Land at Mara airstrips and be on game drive within the hour — ideal for short, high-impact safaris."
              link="Explore fly-in safaris"
            />

            <Specialist
              href="/photography-safaris"
              image="/images/wildlife/lion-mara.png"
              alt="Lion in the Maasai Mara"
              title="Light, Subjects & Patience"
              text="Private vehicles, flexible hours and driver-guides who understand a photographer's rhythm."
              link="Explore photography safaris"
            />
          </div>
        </Container>
      </section>

      {/* WHY TRAVEL WITH US */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionHeading
              title="Why Travel With African Home Adventure Safaris"
              description="Thoughtful planning and meaningful experiences are at the heart of every journey."
            />
          </div>

          <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
            {whyTravel.map((item, index) => {
              const Icon = icons[index] ?? Compass;

              return (
                <article
                  key={item.title}
                  className="border-t border-[#ded3bf] pt-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-cream">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-forest">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* REVIEWS */}
      <section className="bg-[#f3efe4] py-20 md:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionHeading
              title="What Travellers Say"
              description="Read guest feedback on TripAdvisor and discover what travellers highlight about exploring Kenya with us."
            />
          </div>

          <div className="mt-9 max-w-3xl rounded-xl border border-[#e5dac6] bg-white p-7 sm:p-9">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                <Share2 className="h-5 w-5" aria-hidden="true" />
              </span>

              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-forest">
                  Trusted by safari travellers
                </h3>

                <p className="mt-3 leading-relaxed text-charcoal/75">
                  Past guests frequently highlight our knowledgeable local
                  guides, clear communication, and seamless safari planning
                  on our Nairobi TripAdvisor page.
                </p>

                <a
                  href={SITE.tripadvisor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 transition-colors hover:text-[#7a6030] hover:underline motion-reduce:transition-none"
                >
                  Read reviews on TripAdvisor
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FINAL ENQUIRY CTA */}
      <section className="relative isolate min-h-[520px] overflow-hidden bg-forest text-white md:min-h-[580px]">
        <Image
          src="/images/wildlife/leo_silhoettejpg.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />

        <ScrollReplayVideo
          src="/videos/leo.mp4"
          poster="/images/wildlife/leo_silhoettejpg.jpg"
          delayMs={10000}
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        />

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,17,0.88)_0%,rgba(10,25,17,0.66)_55%,rgba(10,25,17,0.35)_100%)]" />

        <Container className="relative grid min-h-[520px] items-center gap-10 py-20 md:min-h-[580px] lg:grid-cols-[1.4fr_auto]">
          <div className="max-w-2xl">
            <h2 className="font-hero text-5xl leading-[1.04] md:text-6xl lg:text-7xl">
              Tell us your dates.
              <span className="block text-[#dfc58e] italic">
                We'll craft the rest.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-relaxed text-white/80">
              Answer six questions about your dates and the parks you want to
              see. We will tailor your requested safari to your needs and get
              back to you within 2 hours.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:max-w-xs">
            <ButtonLink href="/plan-safari" variant="light">
              Plan a Custom Safari
            </ButtonLink>

            <Link
              href={WHATSAPP_GENERAL}
              className="btn btn-outline rounded-full border-white/70 text-white shadow-none transition-colors hover:border-white hover:bg-white hover:text-forest motion-reduce:transition-none"
            >
              WhatsApp Our Team
            </Link>

            <p className="mt-2 text-center text-xs text-white/60">
              Let's plan your East African adventure.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

function Specialist({
  href,
  image,
  alt,
  title,
  text,
  link,
}: {
  href: string;
  image: string;
  alt: string;
  title: string;
  text: string;
  link: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block min-h-[360px] overflow-hidden rounded-xl bg-forest text-white sm:min-h-[400px]"
    >
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5 transition-opacity duration-500 group-hover:from-black/90 motion-reduce:transition-none" />

      <div className="relative flex min-h-[360px] flex-col justify-end p-7 sm:min-h-[400px] sm:p-9">
        <h3 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          {title}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85">
          {text}
        </p>

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
          {link}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
