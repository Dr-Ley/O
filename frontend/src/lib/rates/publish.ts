import type { PublicRate } from "@/types";
import { publicRates } from "@/data/public-rates";

const todayIso = () => new Date().toISOString().slice(0, 10);

export function isRateCurrent(rate: PublicRate, onDate = todayIso()) {
  return rate.publication === "public" && rate.validFrom <= onDate && rate.validUntil >= onDate;
}

export function publicRatesFor(propertyId: string, audience: "international" | "resident" = "international") {
  return publicRates.filter((rate) => {
    if (rate.propertyId !== propertyId || !isRateCurrent(rate)) return false;
    if (rate.audience === "all") return true;
    return rate.audience === audience;
  });
}

function moneyLabel(rate: PublicRate) {
  return rate.currency === "KES"
    ? `KSh ${rate.amount.toLocaleString("en-KE")}`
    : `US$${rate.amount.toLocaleString("en-US")}`;
}

export function fromPriceLabel(propertyId: string, audience: "international" | "resident" = "international") {
  const rates = publicRatesFor(propertyId, audience);
  if (rates.length === 0) return "Request current rates";
  const cheapest = rates.reduce((lowest, rate) => (rate.amount < lowest.amount ? rate : lowest));
  const residentNote = cheapest.audience === "resident" ? " East African resident rate." : "";
  return `Prices from ${moneyLabel(cheapest)} ${cheapest.occupancy}, ${cheapest.mealPlan}.${residentNote} Confirmed on quotation.`;
}

export function cardFromPrice(propertyId: string) {
  const international = publicRatesFor(propertyId, "international");
  if (international.length > 0) {
    const cheapest = international.reduce((lowest, rate) => (rate.amount < lowest.amount ? rate : lowest));
    return `Prices from ${moneyLabel(cheapest)}`;
  }
  const resident = publicRatesFor(propertyId, "resident");
  if (resident.length > 0) {
    const cheapest = resident.reduce((lowest, rate) => (rate.amount < lowest.amount ? rate : lowest));
    return `Prices from ${moneyLabel(cheapest)} resident rate`;
  }
  return "Request current rates";
}

export function stayPriceLabel(stay: { id: string; priceLabel?: string }) {
  const custom = stay.priceLabel?.trim();
  if (custom) return custom;
  return cardFromPrice(stay.id);
}

export function stayFromPriceLabel(stay: { id: string; priceLabel?: string }, audience: "international" | "resident" = "international") {
  const custom = stay.priceLabel?.trim();
  if (custom) return custom;
  return fromPriceLabel(stay.id, audience);
}
