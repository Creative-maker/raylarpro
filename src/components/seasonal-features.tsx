import { Link } from "@tanstack/react-router";
import { ArrowRight, Snowflake, Sparkles } from "lucide-react";
import { useFestiveSeason } from "@/lib/festive-season";

export function FestiveSeasonChrome() {
  const active = useFestiveSeason();
  if (!active) return null;

  return (
    <>
      <div className="seasonal-snowfall" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <Snowflake key={index} />
        ))}
      </div>
      <aside className="relative z-40 border-b border-primary/20 bg-primary-soft px-4 py-2.5 text-accent-foreground" aria-label="Holiday announcement">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-semibold sm:text-sm">
          <Snowflake className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="hidden sm:inline">Holiday bonus, a Q1 2027 priority roadmap with your free Shopify store audit.</span>
          <span className="sm:hidden">Free audit + Q1 2027 roadmap</span>
          <Link to="/services" className="inline-flex items-center gap-1 font-bold underline underline-offset-2">
            Get your free audit <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>
    </>
  );
}

export function FestiveSantaHat() {
  const active = useFestiveSeason();
  if (!active) return null;

  return (
    <svg
      viewBox="0 0 32 26"
      className="pointer-events-none absolute -right-2 -top-3 z-10 h-6 w-6 drop-shadow-sm"
      aria-hidden="true"
    >
      <path d="M3 20 23 2c2 5 4 11 5 19H3Z" className="fill-destructive" />
      <path d="M3 18h25v5H3z" className="fill-background" />
      <circle cx="24" cy="4" r="3" className="fill-background" />
    </svg>
  );
}

export function FestiveAuditBonus({ className = "" }: { className?: string }) {
  const active = useFestiveSeason();
  if (!active) return null;

  return (
    <div className={`flex items-start gap-2.5 rounded-xl border border-primary/20 bg-primary-soft/60 px-3.5 py-3 text-sm leading-relaxed text-accent-foreground ${className}`}>
      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <p>
        <span className="font-bold">Holiday bonus:</span> your free store audit includes a practical Q1 2027 priority roadmap.
      </p>
    </div>
  );
}

export function FestivePortraitBadge() {
  const active = useFestiveSeason();
  if (!active) return null;

  return (
    <div className="absolute left-1/2 top-2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-destructive px-3 py-2 text-destructive-foreground shadow-lg">
      <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="text-[10px] font-bold uppercase leading-tight">Holiday audit bonus<br />Q1 2027 roadmap</span>
    </div>
  );
}