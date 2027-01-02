import {
  Accessibility,
  Bath,
  BedDouble,
  Bike,
  Binoculars,
  Car,
  Coffee,
  Dumbbell,
  Flame,
  Flower2,
  Landmark,
  MapPinned,
  Plane,
  ShowerHead,
  Snowflake,
  Tent,
  Trees,
  Utensils,
  Waves,
  Wifi,
  Wine,
} from "lucide-react";

const icons = [
  { match: /tent|banda|rondavel/i, Icon: Tent },
  { match: /room|suite|villa|twin|double|family/i, Icon: BedDouble },
  { match: /bath|en-suite|ensuite/i, Icon: Bath },
  { match: /shower/i, Icon: ShowerHead },
  { match: /wi-?fi|internet/i, Icon: Wifi },
  { match: /pool|beach|water sport|boat/i, Icon: Waves },
  { match: /restaurant|breakfast|board|dining|bar|meal/i, Icon: Utensils },
  { match: /coffee|tea/i, Icon: Coffee },
  { match: /wine|bar/i, Icon: Wine },
  { match: /spa|massage/i, Icon: Flower2 },
  { match: /gym|fitness/i, Icon: Dumbbell },
  { match: /game drive|wildlife|binocular/i, Icon: Binoculars },
  { match: /park|transfer|vehicle|parking/i, Icon: Car },
  { match: /airstrip|airport|flight|flying/i, Icon: Plane },
  { match: /garden|nature|walk/i, Icon: Trees },
  { match: /campfire|fireplace/i, Icon: Flame },
  { match: /air conditioning|highland|cold/i, Icon: Snowflake },
  { match: /bicycle/i, Icon: Bike },
  { match: /heritage|museum/i, Icon: Landmark },
  { match: /access/i, Icon: Accessibility },
  { match: /location|map/i, Icon: MapPinned },
];

function iconFor(label: string) {
  return icons.find((item) => item.match.test(label))?.Icon ?? BedDouble;
}

export function StayAmenityList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = iconFor(item);
        return (
          <li key={item} className="flex items-start gap-3 rounded-xl bg-white p-3 text-sm text-charcoal/80">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  );
}
