"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import {
  experienceLinks,
  isNavGroup,
  primaryNav,
} from "@/data/navigation";
import { destinationHref, destinations as allDestinations } from "@/data/destinations";
import { cn } from "@/lib/utils";

export function Header({ visibleDestinationSlugs }: { visibleDestinationSlugs?: string[] }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<
    "destinations" | "experiences" | null
  >(null);

  const [mobileDestinationsOpen, setMobileDestinationsOpen] =
    useState(false);

  const [mobileSafarisOpen, setMobileSafarisOpen] =
    useState(false);

  const [atTop, setAtTop] = useState(true);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const visible = new Set(visibleDestinationSlugs ?? []);
  const navDestinations = (country: "Kenya" | "Tanzania") =>
    allDestinations
      .filter((destination) => destination.country === country)
      .filter((destination) => !visibleDestinationSlugs || visible.has(destination.slug))
      .sort((a, b) => (a.homeOrder ?? 1000) - (b.homeOrder ?? 1000) || a.name.localeCompare(b.name))
      .map((destination) => ({
        label: destination.name,
        href: destinationHref(destination),
      }));

  const kenya = navDestinations("Kenya");
  const tanzania = navDestinations("Tanzania");

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileDestinationsOpen(false);
    setMobileSafarisOpen(false);
  };

  // Track scroll position for the desktop utility strip.
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 8);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile navigation with Escape and prevent
  // background scrolling while the navigation is expanded.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileDestinationsOpen(false);
        setMobileSafarisOpen(false);

        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close desktop dropdowns when Escape is pressed.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Close mobile navigation when moving to desktop layout.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
        setMobileDestinationsOpen(false);
        setMobileSafarisOpen(false);
      }
    };

    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
    };
  }, []);

  const desktopLinks = primaryNav.filter(
    (item) =>
      !isNavGroup(item) && item.href !== "/vehicle-hire"
  );

  return (
    <div className="sticky top-0 z-50">
      {/* DESKTOP UTILITY STRIP */}
      <div
        className={cn(
          "hidden overflow-hidden bg-forest transition-[max-height] duration-300 motion-reduce:transition-none lg:block",
          atTop ? "max-h-9" : "max-h-0"
        )}
        aria-hidden={!atTop}
      >
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-end gap-5 px-5 md:px-8">
          <Link
            href="/accommodations"
            tabIndex={atTop ? 0 : -1}
            className="text-xs tracking-wide text-cream/85 transition-colors hover:text-[#dfc58e] motion-reduce:transition-none"
          >
            Accommodations
          </Link>
          <Link
            href="/vehicle-hire"
            tabIndex={atTop ? 0 : -1}
            className="text-xs tracking-wide text-cream/85 transition-colors hover:text-[#dfc58e] motion-reduce:transition-none"
          >
            Vehicle Hire
          </Link>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="relative border-b border-sand/80 bg-white shadow-[0_2px_12px_rgba(24,60,43,0.04)]">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-5 md:px-8">
          {/* BRAND */}
          <Link
            href="/"
            onClick={() => {
              closeMobileMenu();
              setMenu(null);
            }}
            className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden sm:gap-3 lg:flex-none"
            aria-label="African Home Adventure Safaris home"
          >
            <LogoMark width={122} height={42} className="shrink-0" />

            <span className="min-w-0 flex-1 overflow-hidden lg:flex-none">
              <span className="block truncate font-display text-[15px] leading-tight text-forest sm:text-xl md:text-[1.65rem]">
                African Home Adventure Safaris
              </span>

              <span className="mt-1 block truncate text-[8px] tracking-[0.15em] text-[#7a6030] uppercase sm:text-[9px] sm:tracking-[0.18em]">
                Kenya &amp; Tanzania safaris
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden shrink-0 items-center gap-5 lg:flex xl:gap-6"
            aria-label="Primary navigation"
          >
            {/* DESTINATIONS */}
            <div
              className="relative"
              onMouseEnter={() => setMenu("destinations")}
              onMouseLeave={() => setMenu(null)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href="/destinations"
                  onClick={() => setMenu(null)}
                  onFocus={() => setMenu("destinations")}
                  aria-haspopup="true"
                  aria-expanded={menu === "destinations"}
                  className="text-sm text-charcoal transition-colors hover:text-forest motion-reduce:transition-none"
                >
                  Destinations
                </Link>

                <button
                  type="button"
                  aria-label="Toggle destination menu"
                  aria-expanded={menu === "destinations"}
                  aria-controls="desktop-destinations"
                  onClick={() =>
                    setMenu((current) =>
                      current === "destinations"
                        ? null
                        : "destinations"
                    )
                  }
                  className="rounded p-1 text-charcoal/70 hover:bg-cream hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform motion-reduce:transition-none",
                      menu === "destinations" && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                id="desktop-destinations"
                className={cn(
                  "absolute top-full left-1/2 z-50 w-[460px] -translate-x-1/2 pt-4 transition-[opacity,visibility] duration-200 motion-reduce:transition-none",
                  menu === "destinations"
                    ? "visible opacity-100"
                    : "invisible pointer-events-none opacity-0"
                )}
                aria-hidden={menu !== "destinations"}
              >
                <div className="grid max-h-[min(70vh,32rem)] grid-cols-2 gap-7 overflow-y-auto rounded-xl border border-sand bg-white p-6 shadow-xl">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#7a6030] uppercase">
                      Kenya
                    </p>

                    <ul className="mt-4 space-y-3">
                      {kenya.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            tabIndex={
                              menu === "destinations" ? 0 : -1
                            }
                            onClick={() => setMenu(null)}
                            className="text-sm text-charcoal/80 transition-colors hover:text-forest motion-reduce:transition-none"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#7a6030] uppercase">
                      Tanzania
                    </p>

                    <ul className="mt-4 space-y-3">
                      {tanzania.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            tabIndex={
                              menu === "destinations" ? 0 : -1
                            }
                            onClick={() => setMenu(null)}
                            className="text-sm text-charcoal/80 transition-colors hover:text-forest motion-reduce:transition-none"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/accommodations"
                      tabIndex={
                        menu === "destinations" ? 0 : -1
                      }
                      onClick={() => setMenu(null)}
                      className="mt-5 block text-sm text-charcoal/80 transition-colors hover:text-forest motion-reduce:transition-none"
                    >
                      Partner stays
                    </Link>

                    <Link
                      href="/destinations"
                      tabIndex={
                        menu === "destinations" ? 0 : -1
                      }
                      onClick={() => setMenu(null)}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest"
                    >
                      All destinations
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* SAFARIS */}
            <div
              className="relative"
              onMouseEnter={() => setMenu("experiences")}
              onMouseLeave={() => setMenu(null)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href="/safaris"
                  onClick={() => setMenu(null)}
                  onFocus={() => setMenu("experiences")}
                  aria-haspopup="true"
                  aria-expanded={menu === "experiences"}
                  className="text-sm text-charcoal transition-colors hover:text-forest motion-reduce:transition-none"
                >
                  Safaris
                </Link>

                <button
                  type="button"
                  aria-label="Toggle safari menu"
                  aria-expanded={menu === "experiences"}
                  aria-controls="desktop-safaris"
                  onClick={() =>
                    setMenu((current) =>
                      current === "experiences"
                        ? null
                        : "experiences"
                    )
                  }
                  className="rounded p-1 text-charcoal/70 hover:bg-cream hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform motion-reduce:transition-none",
                      menu === "experiences" && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                id="desktop-safaris"
                className={cn(
                  "absolute top-full left-0 z-50 w-72 pt-4 transition-[opacity,visibility] duration-200 motion-reduce:transition-none",
                  menu === "experiences"
                    ? "visible opacity-100"
                    : "invisible pointer-events-none opacity-0"
                )}
                aria-hidden={menu !== "experiences"}
              >
                <ul className="rounded-xl border border-sand bg-white p-3 shadow-xl">
                  {experienceLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        tabIndex={
                          menu === "experiences" ? 0 : -1
                        }
                        onClick={() => setMenu(null)}
                        className="block rounded-lg px-3 py-3 text-sm text-charcoal/80 transition-colors hover:bg-cream hover:text-forest motion-reduce:transition-none"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}

                  <li className="mt-2 border-t border-sand pt-2">
                    <Link
                      href="/safaris"
                      tabIndex={
                        menu === "experiences" ? 0 : -1
                      }
                      onClick={() => setMenu(null)}
                      className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-forest hover:bg-cream"
                    >
                      Browse all safaris
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {desktopLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenu(null)}
                className="whitespace-nowrap text-sm text-charcoal transition-colors hover:text-forest motion-reduce:transition-none"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/plan-safari"
              className="btn btn-primary min-h-11 rounded-full border-0 px-5 text-sm shadow-none transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
            >
              Plan Your Safari
            </Link>
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand text-forest transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:hidden motion-reduce:transition-none"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            data-testid="nav-toggle"
            onClick={() => {
              setOpen((value) => !value);
              setMenu(null);
            }}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          ref={mobilePanelRef}
          id="mobile-nav"
          data-testid="mobile-nav"
          aria-hidden={!open}
          className={cn(
            "absolute top-full right-0 left-0 z-50 max-h-[calc(100svh-76px)] overflow-y-auto overscroll-contain border-t border-sand bg-cream shadow-xl lg:hidden",
            open ? "block" : "hidden"
          )}
        >
          <nav
            className="mx-auto max-w-6xl px-5 py-5 md:px-8"
            aria-label="Mobile navigation"
            inert={!open}
          >
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#7a6030] uppercase">
              Explore East Africa
            </p>

            {/* DESTINATIONS ACCORDION */}
            <div className="border-b border-[#ded3bf]">
              <button
                type="button"
                aria-expanded={mobileDestinationsOpen}
                aria-controls="mobile-destinations"
                onClick={() =>
                  setMobileDestinationsOpen((value) => !value)
                }
                className="flex min-h-14 w-full items-center justify-between text-left text-base font-medium text-forest"
              >
                Destinations
                <ChevronDown
                  className={cn(
                    "h-5 w-5 transition-transform motion-reduce:transition-none",
                    mobileDestinationsOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              <div
                id="mobile-destinations"
                hidden={!mobileDestinationsOpen}
                className="pb-4"
              >
                <div className="grid grid-cols-2 gap-5 rounded-lg bg-white p-4">
                  <div>
                    <p className="mb-3 text-[10px] font-semibold tracking-wider text-[#7a6030] uppercase">
                      Kenya
                    </p>

                    <ul className="space-y-3">
                      {kenya.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={closeMobileMenu}
                            className="block text-sm text-charcoal/80 hover:text-forest"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-3 text-[10px] font-semibold tracking-wider text-[#7a6030] uppercase">
                      Tanzania
                    </p>

                    <ul className="space-y-3">
                      {tanzania.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={closeMobileMenu}
                            className="block text-sm text-charcoal/80 hover:text-forest"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/accommodations"
                      onClick={closeMobileMenu}
                      className="mt-4 block text-sm text-charcoal/80 hover:text-forest"
                    >
                      Partner stays
                    </Link>
                  </div>
                </div>

                <Link
                  href="/destinations"
                  onClick={closeMobileMenu}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-forest"
                >
                  View all destinations
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* SAFARIS ACCORDION */}
            <div className="border-b border-[#ded3bf]">
              <button
                type="button"
                aria-expanded={mobileSafarisOpen}
                aria-controls="mobile-safaris"
                onClick={() =>
                  setMobileSafarisOpen((value) => !value)
                }
                className="flex min-h-14 w-full items-center justify-between text-left text-base font-medium text-forest"
              >
                Safaris
                <ChevronDown
                  className={cn(
                    "h-5 w-5 transition-transform motion-reduce:transition-none",
                    mobileSafarisOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              <div
                id="mobile-safaris"
                hidden={!mobileSafarisOpen}
                className="pb-4"
              >
                <ul className="space-y-1 rounded-lg bg-white p-3">
                  {experienceLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMobileMenu}
                        className="block rounded-lg px-3 py-3 text-sm text-charcoal/80 hover:bg-cream hover:text-forest"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/safaris"
                  onClick={closeMobileMenu}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-forest"
                >
                  Browse all safaris
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* SECONDARY LINKS */}
            <div className="space-y-2 py-4">
              {[
                { label: "Vehicle Hire", href: "/vehicle-hire" },
                { label: "Accommodations", href: "/accommodations" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-12 items-center justify-between rounded-lg px-3 text-sm font-medium text-charcoal transition-colors hover:bg-white hover:text-forest motion-reduce:transition-none"
                >
                  {link.label}
                  <ArrowRight
                    className="h-4 w-4 text-charcoal/40"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            {/* PRIMARY MOBILE CTA */}
            <div className="border-t border-[#ded3bf] pt-5">
              <Link
                href="/plan-safari"
                onClick={closeMobileMenu}
                className="btn btn-primary min-h-12 w-full rounded-full border-0 text-sm shadow-none"
              >
                Plan Your Safari
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <p className="mt-3 text-center text-xs text-charcoal/55">
                Start planning your Kenya or Tanzania adventure.
              </p>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}