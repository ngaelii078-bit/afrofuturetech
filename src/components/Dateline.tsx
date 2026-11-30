"use client";
// Today's date, like the top of a newspaper. Browser only, so a prerendered page never ships a stale date.
import { useNow } from "./useNow";

export default function Dateline() {
  const now = useNow();
  const text = now
    ? new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" }).format(now)
    : " ";
  return (
    <span className="tabular" suppressHydrationWarning>
      {text}
    </span>
  );
}
