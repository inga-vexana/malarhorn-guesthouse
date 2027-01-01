"use client";

import { useEffect, useState } from "react";
import "./intro.css";

// Module scope survives client-side navigation, so the intro plays on a full
// page load but not when the visitor clicks the logo to come back home.
let hasPlayed = false;

export default function IntroLoader() {
  // Decided once, so a re-render (e.g. language change) cannot cut the intro short.
  const [show] = useState(() => typeof window === "undefined" || !hasPlayed);

  useEffect(() => {
    hasPlayed = true;
  }, []);

  if (!show) return null;

  return (
    <div className="introLoader" aria-hidden="true">
      <div className="introMark">
        <span className="introName">Malarhorn</span>
        <span className="introTag">Guesthouse</span>
      </div>
    </div>
  );
}
