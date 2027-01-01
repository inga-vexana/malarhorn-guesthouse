import { NextResponse } from "next/server";

// NOAA's planetary Kp forecast, in three-hour steps (UTC, the same as Icelandic time).
const FORECAST_URL = "https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json";
const HOUR = 60 * 60 * 1000;

type ForecastStep = { time_tag: string; kp: number };

/** Nights are too bright for northern lights from mid-April to late August. */
function isAuroraSeason(now: Date) {
  const day = (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
  return day <= 415 || day >= 825;
}

/** The highest Kp forecast for tonight, 18:00 to 06:00, or null if there is none to show. */
export async function GET() {
  const now = new Date();
  let kp: number | null = null;

  if (isAuroraSeason(now)) {
    try {
      const response = await fetch(FORECAST_URL, {
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(8000),
      });
      if (response.ok) {
        const steps = (await response.json()) as ForecastStep[];
        const start = new Date(now);
        start.setUTCHours(18, 0, 0, 0);
        if (now.getUTCHours() < 6) start.setUTCDate(start.getUTCDate() - 1);
        const from = start.getTime();
        const tonight = steps
          .filter((step) => {
            const time = Date.parse(`${step.time_tag}Z`);
            return time >= from && time < from + 12 * HOUR;
          })
          .map((step) => Number(step.kp))
          .filter(Number.isFinite);
        if (tonight.length) kp = Math.max(...tonight);
      }
    } catch {
      // No forecast: the homepage leaves the box out.
    }
  }

  return NextResponse.json(
    { kp },
    { headers: { "Cache-Control": kp === null ? "no-store" : "public, s-maxage=900" } },
  );
}
