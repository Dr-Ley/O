import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  tone = "dark",
  className,
}: {
  title: string;
  description?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";

  return (
    <div className={cn("max-w-3xl", className)}>
      <h2
        className={cn(
          "text-2xl font-extrabold tracking-tight md:text-[32px]",
          light ? "text-white" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-3 text-base leading-relaxed text-pretty", light ? "text-white/80" : "text-charcoal/70")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
