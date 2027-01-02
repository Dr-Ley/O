"use client";

export function ResidencyToggle({
  value,
  onChange,
}: {
  value?: "international" | "resident";
  onChange: (value: "international" | "resident") => void;
}) {
  const resident = value === "resident";
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-sand bg-cream px-3 py-2">
      <div>
        <p className="text-sm font-medium text-charcoal">{resident ? "Resident" : "Non-resident"}</p>
        <p className="text-xs text-charcoal/60">{resident ? "East African resident rate" : "International traveller rate"}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={resident}
        aria-label="Resident rate"
        onClick={() => onChange(resident ? "international" : "resident")}
        className={`relative h-7 w-12 rounded-full transition ${resident ? "bg-forest" : "bg-sand"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition ${resident ? "translate-x-5" : ""}`}
        />
      </button>
    </div>
  );
}
