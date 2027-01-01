"use client";

import { useEffect, useState } from "react";

const FORECAST_PAGE = "https://en.vedur.is/weather/forecasts/aurora/";

/** Drangsnes lies under the auroral oval, so a low Kp is enough on a clear night. */
function chance(kp: number, is: boolean) {
  if (kp < 1) return is ? "Litlar líkur" : "Low chance";
  if (kp < 2) return is ? "Nokkrar líkur" : "Some chance";
  if (kp < 4) return is ? "Góðar líkur" : "Good chance";
  return is ? "Mjög góðar líkur" : "Very good chance";
}

/** Tonight's northern lights forecast. Shows nothing in summer or without a forecast. */
export default function AuroraForecast({ is }: { is: boolean }) {
  const [kp, setKp] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/aurora", { signal: controller.signal })
      .then((response) => response.json())
      .then((data: { kp: number | null }) => setKp(data.kp))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (kp === null) return null;

  return (
    <a className="hmAurora" href={FORECAST_PAGE} target="_blank" rel="noopener noreferrer">
      <span className="hmAuroraLabel">{is ? "Norðurljós í kvöld" : "Northern lights tonight"}</span>
      <span className="hmAuroraText">
        <span>
          {chance(kp, is)} {is ? "ef það er heiðskírt" : "if skies are clear"}
        </span>
        <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
