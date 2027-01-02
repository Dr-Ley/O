"use client";

import type { ReactNode } from "react";
import { EditableMedia } from "@/components/admin/EditableMedia";
import { EditableChoice, EditableText } from "@/components/admin/EditableText";
import {
  budgetLevels,
  destinationIds,
  propertyTypes,
  stayCategories,
} from "@/lib/admin/stay";
import type { PartnerStay, StayReview } from "@/types";

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-white p-4">
      <p className="text-sm font-bold">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

function StringList({
  items,
  onChange,
  addLabel,
}: {
  items: string[];
  onChange: (items: string[]) => void;
  addLabel: string;
}) {
  return (
    <div>
      <ul className="mt-4 list-disc space-y-3 pl-5">
        {items.map((item, index) => (
          <li key={index} className="leading-relaxed text-charcoal/80">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <EditableText
                  value={item}
                  onChange={(next) => onChange(items.map((entry, itemIndex) => (itemIndex === index ? next : entry)))}
                />
              </div>
              <button
                type="button"
                className="shrink-0 text-sm text-charcoal/60 underline"
                onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="mt-4 text-sm font-medium text-forest" onClick={() => onChange([...items, ""])}>
        {addLabel}
      </button>
    </div>
  );
}

export function StayEditor({
  value,
  onChange,
}: {
  value: PartnerStay;
  onChange: (next: PartnerStay) => void;
}) {
  const update = (partial: Partial<PartnerStay>) => onChange({ ...value, ...partial });
  const gallery = value.gallery?.length ? value.gallery : [{ src: value.image, alt: value.imageAlt }];

  return (
    <div className="space-y-12 pb-28">
      <section>
        <article className="flex max-w-md flex-col overflow-hidden rounded-xl border border-[#e6dcc8] bg-white shadow-sm">
          <div className="relative aspect-[16/10] bg-sand">
            <EditableMedia
              src={gallery[0]?.src ?? value.image}
              alt={gallery[0]?.alt ?? value.imageAlt}
              onChange={(src) => {
                const next = gallery.map((item, index) => (index === 0 ? { ...item, src } : item));
                update({ gallery: next, image: src, imageAlt: next[0]?.alt ?? value.imageAlt });
              }}
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="text-sm font-bold text-forest">
              <EditableChoice
                value={value.category}
                options={stayCategories}
                onChange={(category) => update({ category: category as PartnerStay["category"] })}
              />
            </div>
            <EditableText value={value.name} onChange={(name) => update({ name })} className="mt-2 font-display text-3xl" />
            <div className="mt-1 text-sm text-olive underline">
              <EditableText value={value.location} onChange={(location) => update({ location })} />
            </div>
            <div className="mt-3 text-sm leading-relaxed text-charcoal/75">
              <EditableText value={value.summary} onChange={(summary) => update({ summary })} multiline />
            </div>
            <div className="mt-3 text-base font-bold">
              <EditableText
                value={value.priceLabel?.trim() || "Request current rates"}
                onChange={(priceLabel) => update({ priceLabel })}
              />
            </div>
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Fact label="Web address">
          <EditableText value={value.slug} onChange={(slug) => update({ slug })} />
        </Fact>
        <Fact label="Destination">
          <EditableChoice
            value={value.destinationId}
            options={destinationIds}
            onChange={(destinationId) => update({ destinationId })}
          />
        </Fact>
        <Fact label="Service area">
          <EditableText value={value.serviceArea} onChange={(serviceArea) => update({ serviceArea })} />
        </Fact>
        <Fact label="Property type">
          <EditableChoice
            value={value.propertyType}
            options={propertyTypes}
            onChange={(propertyType) => update({ propertyType: propertyType as PartnerStay["propertyType"] })}
          />
        </Fact>
        <Fact label="Budget">
          <EditableChoice
            value={value.budgetLevel}
            options={budgetLevels}
            onChange={(budgetLevel) => update({ budgetLevel: budgetLevel as PartnerStay["budgetLevel"] })}
          />
        </Fact>
        <Fact label="Visible on the website">
          <button
            type="button"
            className="text-sm font-medium text-forest"
            onClick={() => update({ status: value.status === "active" ? "draft" : "active" })}
          >
            {value.status === "active" ? "Enabled" : "Disabled"}
          </button>
        </Fact>
        <Fact label="Price shown on cards">
          <EditableText
            value={value.priceLabel?.trim() || "Request current rates"}
            onChange={(priceLabel) => update({ priceLabel })}
          />
        </Fact>
        <Fact label="Family suitable">
          <button type="button" className="text-sm text-forest" onClick={() => update({ familySuitable: !value.familySuitable })}>
            {value.familySuitable ? "Yes" : "No"}
          </button>
        </Fact>
        <Fact label="Honeymoon suitable">
          <button type="button" className="text-sm text-forest" onClick={() => update({ honeymoonSuitable: !value.honeymoonSuitable })}>
            {value.honeymoonSuitable ? "Yes" : "No"}
          </button>
        </Fact>
      </section>

      <section>
        <h2 className="font-display text-3xl">Description</h2>
        <div className="mt-3 leading-relaxed text-charcoal/75">
          <EditableText value={value.description} onChange={(description) => update({ description })} multiline />
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl">Images</h2>
        <div className="mt-4 space-y-4">
          {gallery.map((item, index) => (
            <figure key={`${item.src}-${index}`} className="overflow-hidden rounded-xl border border-sand bg-white">
              <div className="relative aspect-[16/9] bg-sand">
                <EditableMedia
                  src={item.src}
                  alt={item.alt}
                  onChange={(src) => {
                    const next = gallery.map((entry, entryIndex) => (entryIndex === index ? { ...entry, src } : entry));
                    update({
                      gallery: next,
                      image: next[0]?.src ?? value.image,
                      imageAlt: next[0]?.alt ?? value.imageAlt,
                    });
                  }}
                />
              </div>
              <figcaption className="flex items-start gap-3 p-3">
                <div className="min-w-0 flex-1 text-sm text-charcoal/70">
                  <EditableText
                    value={item.alt}
                    onChange={(alt) => {
                      const next = gallery.map((entry, entryIndex) => (entryIndex === index ? { ...entry, alt } : entry));
                      update({ gallery: next, imageAlt: next[0]?.alt ?? value.imageAlt });
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="shrink-0 text-sm text-charcoal/60 underline"
                  onClick={() => {
                    const next = gallery.filter((_, entryIndex) => entryIndex !== index);
                    update({
                      gallery: next,
                      image: next[0]?.src ?? "",
                      imageAlt: next[0]?.alt ?? "",
                    });
                  }}
                >
                  Delete
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
        <button
          type="button"
          className="mt-4 text-sm font-medium text-forest"
          onClick={() => update({ gallery: [...gallery, { src: gallery[0]?.src ?? value.image, alt: value.name }] })}
        >
          Add image
        </button>
      </section>

      <section>
        <h2 className="font-display text-3xl">Meal plans</h2>
        <StringList items={value.mealPlans} onChange={(mealPlans) => update({ mealPlans })} addLabel="Add meal plan" />
      </section>
      <section>
        <h2 className="font-display text-3xl">Rooms</h2>
        <StringList items={value.rooms} onChange={(rooms) => update({ rooms })} addLabel="Add room" />
      </section>
      <section>
        <h2 className="font-display text-3xl">Facilities</h2>
        <StringList items={value.facilities} onChange={(facilities) => update({ facilities })} addLabel="Add facility" />
      </section>
      <section>
        <h2 className="font-display text-3xl">Seasons</h2>
        <div className="mt-3 text-sm text-charcoal/70">
          <EditableText value={value.seasons} onChange={(seasons) => update({ seasons })} multiline />
        </div>
      </section>
      <section>
        <h2 className="font-display text-3xl">Policies</h2>
        <StringList items={value.policies} onChange={(policies) => update({ policies })} addLabel="Add policy" />
      </section>
      <section>
        <h2 className="font-display text-3xl">Important information</h2>
        <StringList
          items={value.importantInformation}
          onChange={(importantInformation) => update({ importantInformation })}
          addLabel="Add information"
        />
      </section>
      <section>
        <h2 className="font-display text-3xl">Accessibility</h2>
        <StringList items={value.accessibility} onChange={(accessibility) => update({ accessibility })} addLabel="Add accessibility note" />
      </section>
      <section>
        <h2 className="font-display text-3xl">Reviews</h2>
        <ul className="mt-4 space-y-4">
          {value.reviews.map((review, index) => (
            <li key={`${review.source}-${index}`} className="rounded-xl border border-sand bg-white p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <Fact label="Source">
                  <EditableChoice
                    value={review.source}
                    options={["Tripadvisor", "Expedia"]}
                    onChange={(source) =>
                      update({
                        reviews: value.reviews.map((entry, reviewIndex) =>
                          reviewIndex === index ? { ...entry, source: source as StayReview["source"] } : entry,
                        ),
                      })
                    }
                  />
                </Fact>
                <Fact label="Score">
                  <EditableText
                    value={String(review.score)}
                    onChange={(score) =>
                      update({
                        reviews: value.reviews.map((entry, reviewIndex) =>
                          reviewIndex === index ? { ...entry, score: Number(score) || 0 } : entry,
                        ),
                      })
                    }
                  />
                </Fact>
                <Fact label="Scale">
                  <EditableChoice
                    value={String(review.scale)}
                    options={["5", "10"]}
                    onChange={(scale) =>
                      update({
                        reviews: value.reviews.map((entry, reviewIndex) =>
                          reviewIndex === index ? { ...entry, scale: Number(scale) === 10 ? 10 : 5 } : entry,
                        ),
                      })
                    }
                  />
                </Fact>
                <Fact label="Review count">
                  <EditableText
                    value={review.reviewCount ? String(review.reviewCount) : ""}
                    onChange={(reviewCount) =>
                      update({
                        reviews: value.reviews.map((entry, reviewIndex) =>
                          reviewIndex === index ? { ...entry, reviewCount: Number(reviewCount) || undefined } : entry,
                        ),
                      })
                    }
                  />
                </Fact>
                <Fact label="Stars">
                  <EditableText
                    value={review.stars ? String(review.stars) : ""}
                    onChange={(stars) =>
                      update({
                        reviews: value.reviews.map((entry, reviewIndex) =>
                          reviewIndex === index ? { ...entry, stars: Number(stars) || undefined } : entry,
                        ),
                      })
                    }
                  />
                </Fact>
                <Fact label="Checked on">
                  <EditableText
                    value={review.checkedOn}
                    onChange={(checkedOn) =>
                      update({
                        reviews: value.reviews.map((entry, reviewIndex) =>
                          reviewIndex === index ? { ...entry, checkedOn } : entry,
                        ),
                      })
                    }
                  />
                </Fact>
              </div>
              <div className="mt-3 text-sm">
                <EditableText
                  value={review.url}
                  onChange={(url) =>
                    update({
                      reviews: value.reviews.map((entry, reviewIndex) => (reviewIndex === index ? { ...entry, url } : entry)),
                    })
                  }
                />
              </div>
              <button
                type="button"
                className="mt-3 text-sm text-charcoal/60 underline"
                onClick={() => update({ reviews: value.reviews.filter((_, reviewIndex) => reviewIndex !== index) })}
              >
                Delete review
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-4 text-sm font-medium text-forest"
          onClick={() =>
            update({
              reviews: [
                ...value.reviews,
                { source: "Tripadvisor", score: 0, scale: 5, url: "", checkedOn: new Date().toISOString().slice(0, 10) },
              ],
            })
          }
        >
          Add review
        </button>
      </section>
    </div>
  );
}
