import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const partnerLogos = [
  { src: "/images/partners/kato.png", alt: "KATO bonded member", href: "https://katokenya.org/kato-members-directory/" },
  { src: "/images/partners/Logo-TRA.png", alt: "Tourism Regulatory Authority", href: "https://www.tra.go.ke/" },
  { src: "/images/partners/tripadvisorpartner.png", alt: "Tripadvisor", href: SITE.tripadvisor },
  { src: "/images/partners/AHA_logo.png", alt: "AHA partner", href: "https://www.africahomeadventure.com/" },
  { src: "/images/partners/kvcdp.png", alt: "KVCDP", href: "https://www.kvcdp.org/index.html" },
  { src: "/images/partners/EWClogo.png", alt: "Enchoro Wildlife Camp", href: "https://enchorowildlifecamp.com/" },
  { src: "/images/partners/award.png", alt: "Tripadvisor Travellers' Choice 2024", href: SITE.tripadvisor },
];

export function PartnerLogos() {
  return (
    <div className="overflow-hidden border-b border-sand bg-white py-6 text-charcoal">
      <div className="mb-4 text-center">
        <p className="text-2xl font-display font-bold tracking-widest text-forest/70 uppercase">Trusted Partners & Certifications</p>
      </div>
      <div className="partner-logo-marquee flex w-max items-center gap-14">
        {Array.from({ length: 2 }).flatMap((_, groupIndex) =>
          partnerLogos.map((logo) => (
            <a
              key={`${groupIndex}-${logo.src}`}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={groupIndex === 1 ? true : undefined}
              tabIndex={groupIndex === 1 ? -1 : undefined}
              className={cn(
                "flex h-24 w-44 shrink-0 items-center justify-center bg-white px-5 sm:h-28 sm:w-52",
                groupIndex === 1 && "partner-logo-marquee-clone",
              )}
            >
              <img src={logo.src} alt={groupIndex === 1 ? "" : logo.alt} className="max-h-20 w-auto max-w-full object-contain sm:max-h-24" />
            </a>
          )),
        )}
      </div>
    </div>
  );
}
