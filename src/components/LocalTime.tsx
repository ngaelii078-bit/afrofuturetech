"use client";
// Live local time for one office. Browser only: the prerendered HTML shows a dash.
import { useNow } from "./useNow";

function partOfDay(h: number) {
  if (h < 5) return "night";
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  if (h < 21) return "evening";
  return "night";
}

export function useClock(timeZone: string) {
  const now = useNow();
  if (!now) return null;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    weekday: "long",
    timeZoneName: "short",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour"));
  return {
    time: `${get("hour")}:${get("minute")}`,
    weekday: get("weekday"),
    zone: get("timeZoneName"),
    part: partOfDay(hour),
  };
}

export function Clock({ timeZone, zoneLabel, className }: { timeZone: string; zoneLabel?: string; className?: string }) {
  const c = useClock(timeZone);
  // en-GB gives "GMT"/"BST" for London but "GMT+2" for Johannesburg; prefer the office's own label then.
  const zone = c && /^[A-Z]{2,5}$/.test(c.zone) ? c.zone : zoneLabel;
  return (
    <span className={className} suppressHydrationWarning>
      <span className="tabular">{c ? c.time : "--:--"}</span>
      <span className="kicker ml-1.5 align-middle opacity-65">{c ? zone : zoneLabel}</span>
    </span>
  );
}

export function DayPart({ timeZone, city }: { timeZone: string; city: string }) {
  const c = useClock(timeZone);
  return <span suppressHydrationWarning>{c ? `${c.weekday} ${c.part} in ${city}` : `Office in ${city}`}</span>;
}
