"use client";

import { useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { useSafeLang } from "./components/LangContext";
import { Photo } from "./components/shared";
import { images, addDays } from "./lib/constants";
import { BookingLink } from "./components/BookingLink";
import IntroLoader from "./components/IntroLoader";

type SearchParams = {
  arrival: string;
  departure: string;
  adults: number;
  children: number;
  promoCode: string;
};

const BASE_URL = "https://www.malarhorn.is";

const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${BASE_URL}/#lodging`,
  name: "Malarhorn Guesthouse",
  alternateName: "Malarhorn",
  url: BASE_URL,
  description:
    "Malarhorn Guesthouse is nestled in the peaceful fishing village of Drangsnes in the Westfjords, surrounded by breathtaking nature and beautiful sea views. Choose from cosy double and twin rooms, spacious family rooms or fully equipped apartments. During the summer, guests can enjoy breakfast, dine at Malarkaffi and explore the area on scenic boat tours. The geothermal swimming pool and seaside hot tubs are just a short walk away.",
  image: [
    `${BASE_URL}${images.stayDine}`,
    `${BASE_URL}${images.about}`,
    `${BASE_URL}${images.guesthouse}`,
    `${BASE_URL}${images.hotPots}`,
  ],
  telephone: "+3544614345",
  email: "malarhorn@malarhornguesthouse.is",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Grundargata 17",
    postalCode: "520",
    addressLocality: "Drangsnes",
    addressRegion: "Westfjords",
    addressCountry: "IS",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 65.689684,
    longitude: -21.435367,
  },
  checkinTime: "15:00",
  checkoutTime: "11:00",
  hasMap: "https://www.google.com/maps/search/?api=1&query=Grundargata+17%2C+520+Drangsnes%2C+Iceland",
  sameAs: [
    "https://www.facebook.com/profile.php?id=100063630351484",
    "https://www.instagram.com/malarhornguesthouse/",
    "https://www.tiktok.com/@malarhorn",
    "https://www.youtube.com/@MalarhornGuesthouse",
    "https://www.rednote.com/user/profile/6a83afdb000000000301d20d",
  ],
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://online.bookvisit.com/accommodation?channelId=5780d487-02bc-4988-8121-30c65f421168",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    result: {
      "@type": "LodgingReservation",
      name: "Book accommodation at Malarhorn Guesthouse",
    },
  },
};

export default function HomePage() {
  const { lang } = useSafeLang();
  const is = lang === "is";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd).replace(/</g, "\\u003c") }}
      />
      <IntroLoader />
      <section className="hx">
        <div className="hxMedia">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero-poster.jpg"
            aria-hidden="true"
          >
            <source src="/hero-web.mp4" type="video/mp4" />
          </video>
          <div className="hxShade" />
        </div>
        <div className="hxCopy">
          <h1>
            <span className="sr-only">Malarhorn Guesthouse: </span>
            {is
              ? "Þar sem hafið, fjöllin og náttúran skapa einstaka upplifun"
              : "Where the ocean, mountains and nature create a truly unique experience"}
          </h1>
          <BookingLink className="hxBook">{is ? "Bóka herbergi" : "Book a room"}</BookingLink>
        </div>
        <p className="hxAddr">Grundargata 17, 520 Drangsnes</p>
      </section>

      <section className="sv">
        <div className="sg">
          {[
            [
              is ? "/gisting" : "/accommodation",
              is ? "Gisting" : "Accommodation",
              is
                ? "Þægileg herbergi og íbúðir með útsýni yfir hafið."
                : "Comfortable rooms and apartments with ocean views.",
            ],
            [
              is ? "/veitingastadur" : "/restaurant",
              is ? "Veitingastaður" : "Restaurant",
              is
                ? "Ferskt íslenskt hráefni í hlýu andrúmslofti."
                : "Fresh local cuisine in a warm atmosphere.",
              is ? "Aðeins á sumrin" : "Summer only",
            ],
            [
              is ? "/siglingar" : "/sailing",
              is ? "Siglingar" : "Sailing",
              is
                ? "Ævintýrasigling út í Grímsey."
                : "Explore the Westfjords on an unforgettable adventure.",
              is ? "Aðeins á sumrin" : "Summer season only",
            ],
          ].map(([href, title, text, seasonTag]) => (
            <Link className="sc" key={href} href={href}>
              <h3>{title}</h3>
              <p>{text}</p>
              {seasonTag && <span className="sct">{seasonTag}</span>}
              <span className="scl">{is ? "Frekari upplýsingar →" : "Learn more →"}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ab">
        <div className="ai">
          <div className="aw">
            <Photo src="/images/home/guesthouse-rock.jpg" />
          </div>
          <div className="at">
                <h2 className="st">{is ? "Meira en bara gisting" : "More than a place to stay"}</h2>
            <p>
              {is
                ? "Á Malarhorni færðu rólega dvöl í einstöku umhverfi, persónulega þjónustu og aðgang að náttúrulífi sem fæst varla annars staðar."
                : "At Malarhorn, you get more than a place to stay: a peaceful retreat, personal service, and access to nature you will hardly find anywhere else."}
            </p>
            <ul className="cl">
              {(is
                ? [
                    "Stórkostlegt útsýni yfir haf og fjöll",
                    "Stutt ganga að heitu pottunum",
                    "Siglingar til Grímsey",
                    "Ferskur matur úr íslenskum hráefnum",
                    "Persónuleg þjónusta í sjávarþorpi",
                  ]
                : [
                    "Stunning ocean and mountain views",
                    "Short walk to the Drangsnes hot pots",
                    "Sailing trips to Grímsey island",
                    "Fresh, locally inspired restaurant",
                    "Personal service in a seaside village",
                  ]
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <BookingLink className="bp">{is ? "Bóka gistingu" : "Book your stay"}</BookingLink>
          </div>
        </div>
      </section>

      <section className="vg">
        <div className="vgi">
          <h2 className="st">{is ? "Þorpið við fjörðinn" : "The village by the fjord"}</h2>
          <p className="vgIntro">
            {is
  ? "Á Drangsnesi er stutt í náttúruna, sjóinn og kyrrðina. Þorpið stendur við Steingrímsfjörð á Ströndum og á sér langa sögu sem lítið sjávarútvegssamfélag."
  : "In Drangsnes, nature, the sea and stillness are never far away. The village stands on Steingrímsfjörður in the Westfjords' Strandir region and has a long history as a small fishing community."}
          </p>
          <div className="vgGrid">
            {[
              {
                src: "/images/home/village-grimsey.jpg",
                cls: "vgA",
                alt: is ? "Drangsnes og Grímsey séð úr lofti" : "Aerial view of Drangsnes with Grímsey island beyond",
              },
              {
                src: "/images/home/grimsey.jpg",
                cls: "vgB",
                alt: is ? "Grímsey með appelsínugulum vitanum" : "Grímsey island with its orange lighthouse",
              },
              {
                src: "/images/home/malarhorn-aerial.jpg",
                cls: "vgC",
                alt: is ? "Malarhorn og nágrenni séð úr lofti" : "Aerial view of Malarhorn Guesthouse and its surroundings",
              },
              {
                src: "/images/home/village-fog.jpg",
                cls: "vgD",
                alt: is ? "Drangsnes í þoku við sjóinn" : "Drangsnes in the mist beside the sea",
              },
            ].map((p) => (
              <div
                key={p.src}
                className={`vgPhoto ${p.cls}`}
                role="img"
                aria-label={p.alt}
                style={{ backgroundImage: `url("${p.src}")` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="hp">
        <div className="hpi">
          <div className="hpt">
                <h2 className="st">
              {is ? "Upplifðu heitu pottana á Drangsnesi" : "Drangsnes hot pots by the ocean"}
            </h2>
            <p>
              {is
                ? "Heitu pottarnir á Drangsnesi bjóða upp á einstaka slökun við sjávarsíðuna með útsýni yfir hafið og Grímsey."
                : "The hot pots in Drangsnes are set right on the shoreline with uninterrupted views of the ocean and Grímsey island."}
            </p>
            <BookingLink className="bp">{is ? "Bóka gistingu" : "Book your stay"}</BookingLink>
          </div>
          <Photo src="/images/home/hot-tub-sunset.jpg" />
        </div>
      </section>
    </>
  );
}
