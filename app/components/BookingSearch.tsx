"use client";

import { useEffect, useRef } from "react";
import { getBookingUrl } from "../lib/booking-url";

const CHANNEL_ID = "5780d487-02bc-4988-8121-30c65f421168";
const SCRIPT_ID = "bookvisit-widget";
const SCRIPT_SRC = "https://reservations.bookvisit.com/widget?type=accommodation";
const CONTAINER_ID = "widgetContainer";

// The bar lives in its own shadow root, where Bookvisit sets these from its
// admin settings. The colours are set in home.css.
const WIDGET_CSS = `
  [style*="--bv-"] {
    --bv-bodyFontFamily: var(--font-sans) !important;
    --bv-buttonFontFamily: var(--font-sans) !important;
    --bv-buttonFontSize: 20px !important;
    --bv-buttonRoundedCorners: 999px !important;
    --bv-buttonTextTransform: none !important;
  }
  button[class*="min-h-"] {
    min-height: 58px;
  }
  button[class*="min-h-"] p {
    font-size: 19px;
  }
  button[class*="min-h-"] svg {
    height: 21px;
    width: 21px;
  }
`;

type BookvisitWindow = Window & {
  BV?: { SPWidget?: (config: Record<string, string>) => void };
};

/**
 * Bookvisit's own redirect drops gclid, utm_* and the other ad parameters.
 * This turns its search address into the same search on the booking page,
 * with the parameters kept. Returns null if the address is not as expected,
 * so that Bookvisit's own redirect is used.
 */
function trackedSearchUrl(action: string, culture: string) {
  try {
    const search = new URL(action).searchParams;
    const date = search.get("StartDate")?.match(/^(\d{4})-(\d{2})-(\d{2})/);
    const nights = search.get("NrNights");
    const rooms = search.get("RoomConfig");
    if (!date || !Number(nights) || !rooms) return null;

    const url = new URL(getBookingUrl());
    url.searchParams.set("year", date[1]);
    url.searchParams.set("month", String(Number(date[2])));
    url.searchParams.set("day", String(Number(date[3])));
    url.searchParams.set("nrnights", String(nights));
    url.searchParams.set("roomConfig", rooms);
    url.searchParams.set("culture", culture);
    url.searchParams.set("currency", "ISK");
    return url.toString();
  } catch {
    return null;
  }
}

/** Bookvisit's search bar: dates, guests and a search button in one row. */
export default function BookingSearch({ is }: { is: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const culture = is ? "is-IS" : "en-GB";

  useEffect(() => {
    const bv = window as BookvisitWindow;
    const el = container.current;
    if (!el) return;
    let cancelled = false;

    // Bookvisit uses this shadow root when it is already there.
    const root = el.shadowRoot ?? el.attachShadow({ mode: "open", delegatesFocus: true });
    if ("adoptedStyleSheets" in root && !root.adoptedStyleSheets.length) {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(WIDGET_CSS);
      root.adoptedStyleSheets = [sheet];
    }

    // Bookvisit puts the form it submits in the page, outside the bar.
    const onSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement;
      if (!form.id.startsWith("bv-widget-form")) return;
      const url = trackedSearchUrl(form.action, culture);
      if (!url) return;
      event.preventDefault();
      window.location.href = url;
    };

    const render = () => {
      if (cancelled) return;
      bv.BV?.SPWidget?.({
        channelId: CHANNEL_ID,
        widgetLayout: "StandardWideCompact",
        WidgetContainerId: CONTAINER_ID,
        promoCode: "false",
        corpCode: "false",
        agentCode: "false",
        openOption: "redirect",
        loginLink: "false",
        currency: "ISK",
        languageCulture: culture,
        accommodationTypePicker: "false",
        type: "single_property",
      });
    };

    document.addEventListener("submit", onSubmit);

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (bv.BV?.SPWidget) {
      render();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = SCRIPT_SRC;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", render);
    }

    return () => {
      cancelled = true;
      script?.removeEventListener("load", render);
      document.removeEventListener("submit", onSubmit);
    };
  }, [culture]);

  return (
    <div className="hmSearch" role="region" aria-label={is ? "Leita að lausum herbergjum" : "Search for available rooms"}>
      <div id={CONTAINER_ID} ref={container} />
    </div>
  );
}
