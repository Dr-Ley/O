"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface Chip {
  slug: string;
  name: string;
}

interface DestinationFilterProps {
  chips: Chip[];
  activeSlug: string;
  // Pass a base path or helper if your listHref is a server function
  // e.g., getHref={(slug) => listHref(slug)} (or build the URL string here)
  basePath?: string;
}

export function DestinationFilter({
  chips,
  activeSlug,
  basePath = "/destinations",
}: DestinationFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeChip = chips.find((item) => item.slug === activeSlug) ?? chips[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const buildHref = (slug: string) =>
    slug ? `${basePath}?destination=${slug}` : basePath;

  return (
    <div
      ref={dropdownRef}
      className="sticky top-20 z-20 inline-block bg-white py-3"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2 text-sm font-bold text-charcoal transition-colors hover:border-forest active:scale-95"
      >
        <span>Filter: {activeChip?.name ?? "All"}</span>
        <svg
          className={`h-4 w-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <nav
          aria-label="Filter by destination"
          className="absolute left-0 mt-2 w-56 overflow-hidden rounded-2xl border border-charcoal/15 bg-white py-1.5 shadow-lg"
        >
          <ul className="flex max-h-72 flex-col overflow-y-auto">
            {chips.map((item) => {
              const active = activeSlug === item.slug;
              return (
                <li key={item.slug || "all"}>
                  <Link
                    href={buildHref(item.slug)}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2.5 text-sm font-bold transition-colors ${
                      active
                        ? "bg-forest text-white"
                        : "text-charcoal hover:bg-forest/10 hover:text-forest"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}