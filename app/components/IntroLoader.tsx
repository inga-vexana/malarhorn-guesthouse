"use client";

import { useEffect } from "react";

// Module scope survives client-side navigation, so the intro plays on a full
// page load but not when the visitor clicks the logo to come back home.
let hasPlayed = false;

export default function IntroLoader() {
  const isServer = typeof window === "undefined";

  useEffect(() => {
    hasPlayed = true;
  }, []);

  if (!isServer && hasPlayed) return null;

  return (
    <div className="introLoader" aria-hidden="true">
      <div className="introMark">
        <span className="introName">Malarhorn</span>
        <span className="introTag">Guesthouse · Drangsnes · Westfjords</span>
      </div>
    </div>
  );
}
