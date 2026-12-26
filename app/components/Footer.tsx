"use client";

import Link from "next/link";
import { useSafeLang } from "./LangContext";
import { translations } from "../lib/constants";
import { OPEN_COOKIE_PREFERENCES_EVENT } from "./CookieConsent";

export default function Footer() {
  const { lang } = useSafeLang();
  const t = translations[lang];

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFERENCES_EVENT));
  };

  return (
    <footer>
      <div className="fgd">
        <div className="fb">
          <img src="/logo-dark.png" alt="Malarhorn" className="footer-logo" />
          <p>{t.footerDescription}</p>
        </div>
        <div className="fc">
          <h4>{t.find}</h4>
          <p>Grundargata 17</p>
          <p>520 Drangsnes, Iceland</p>
          <h4 className="fc-sub">Malarkaffi</h4>
          <p>Closed</p>
        </div>
        <div className="fc">
          <h4>{t.contact}</h4>
          <a href="tel:+3544614345">+354 461 4345</a>
          <p className="ft-label">
            {lang === "en" ? "24/7 Assistance" : "Aðstoð utan opnunartíma"}
          </p>
          <a href="tel:+3544192801">+354 419 2801</a>
          <a href="mailto:malarhorn@malarhornguesthouse.is">
            malarhorn@malarhornguesthouse.is
          </a>
          <Link href={lang === "en" ? "/en/contact" : "/hafa-samband"}>
            {lang === "en" ? "Send an inquiry" : "Senda fyrirspurn"}
          </Link>
        </div>
      </div>
      <div className="fb2">
        <p>&copy; 2026 Malarhorn Guesthouse</p>
        <div className="fso">
          <button type="button" className="cc-footer-link" onClick={openCookiePreferences}>
            {lang === "en" ? "Cookie settings" : "Stilla vafrakökur"}
          </button>
          <a
            href="https://www.facebook.com/profile.php?id=100063630351484"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.6H7.6v3.3h2.8V22h3.1z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/malarhornguesthouse/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
