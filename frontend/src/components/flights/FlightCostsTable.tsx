import { formatUsd } from "@/lib/utils";

export type FlightCostRow = {
  from: string;
  minUsd: number;
  maxUsd: number;
  season: string;
};

export const flightCostRows: FlightCostRow[] = [
  { from: "London/Europe", minUsd: 600, maxUsd: 1200, season: "Varies by season" },
  { from: "New York/US East Coast", minUsd: 900, maxUsd: 1800, season: "Direct options limited" },
  { from: "Los Angeles/US West Coast", minUsd: 1000, maxUsd: 2000, season: "Usually 1-2 stops" },
  { from: "Dubai/Middle East", minUsd: 400, maxUsd: 800, season: "Frequent direct flights" },
  { from: "Mumbai/India", minUsd: 350, maxUsd: 700, season: "Good connections" },
  { from: "Sydney/Australia", minUsd: 1200, maxUsd: 2200, season: "Via Middle East" },
];

export function FlightCostsTable({ rows = flightCostRows }: { rows?: FlightCostRow[] }) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-xl border border-sand bg-white">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <caption className="sr-only">
          Typical round-trip flight costs to Kenya for a safari, in US dollars
        </caption>
        <thead>
          <tr className="border-b border-sand bg-cream text-charcoal">
            <th className="px-4 py-3 font-medium">Departing from</th>
            <th className="px-4 py-3 font-medium">Price range (round trip)</th>
            <th className="px-4 py-3 font-medium">Notes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((cost, index) => (
            <tr key={cost.from} className={index % 2 === 0 ? "bg-white" : "bg-cream/60"}>
              <td className="px-4 py-3 text-charcoal">{cost.from}</td>
              <td className="px-4 py-3 font-medium text-charcoal">
                {formatUsd(cost.minUsd)} – {formatUsd(cost.maxUsd)}
              </td>
              <td className="px-4 py-3 text-charcoal/75">{cost.season}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
