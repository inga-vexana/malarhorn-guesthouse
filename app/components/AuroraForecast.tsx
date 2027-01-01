"use client";

import { useEffect, useState } from "react";
import "./aurora.css";

const FORECAST_PAGE = "https://en.vedur.is/weather/forecasts/aurora/";

/** Drangsnes lies under the auroral oval, so a low Kp is enough on a clear night. */
function chance(kp: number, is: boolean) {
  if (kp < 1) return is ? "Litlar líkur" : "A low chance";
  if (kp < 2) return is ? "Nokkrar líkur" : "Some chance";
  if (kp < 4) return is ? "Góðar líkur" : "A good chance";
  return is ? "Mjög góðar líkur" : "A very good chance";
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
  const level = Math.round(kp);

  return (
    <a className="aurora" href={FORECAST_PAGE} target="_blank" rel="noopener noreferrer">
      <span className="auroraSky" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <svg className="auroraHills" viewBox="0 0 940 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 78 90 52l70 20 95-44 60 26 70-14 110 46 95-30 80 18 105-50 75 34 90-18v80H0z" />
      </svg>

      <span className="auroraCopy">
        <span className="auroraLabel">{is ? "Norðurljós í kvöld" : "Northern lights tonight"}</span>
        <span className="auroraChance">{chance(kp, is)}</span>
        <span>{is ? "ef það er heiðskírt yfir Drangsnesi" : "if skies are clear over Drangsnes"}</span>
      </span>

      <span className="auroraSide">
        <span className="auroraBars" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={i < level ? "auroraOn" : undefined} style={{ height: 12 + i * 5 }} />
          ))}
        </span>
        <span>{is ? `Virkni ${level} af 9` : `Activity ${level} of 9`}</span>
        <span className="auroraLink">
          {is ? "Skoða spána" : "See the forecast"} <span aria-hidden="true">→</span>
        </span>
      </span>
    </a>
  );
}
