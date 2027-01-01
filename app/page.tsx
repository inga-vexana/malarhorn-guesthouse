"use client";

import Image from "next/image";
import Link from "next/link";
import { useSafeLang } from "./components/LangContext";
import { images } from "./lib/constants";
import { BookingLink } from "./components/BookingLink";
import IntroLoader from "./components/IntroLoader";
import AuroraForecast from "./components/AuroraForecast";
import BookingSearch from "./components/BookingSearch";
import IcelandMap from "./components/IcelandMap";
import "./home.css";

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

  const services = [
    {
      href: is ? "/gisting" : "/en/accommodation",
      src: "/IMG_0529-1-scaled.jpg",
      alt: is ? "Verönd við herbergin með útsýni yfir hafið" : "Terrace outside the rooms with an ocean view",
      title: is ? "Gisting" : "Accommodation",
      text: is
        ? "Notaleg herbergi með fallegu útsýni yfir hafið."
        : "Comfortable rooms and apartments with beautiful ocean views.",
    },
    {
      href: is ? "/veitingastadur" : "/en/restaurant",
      src: "/Malarhorn-Guesthouse-Arjan-Wilmsen-68-scaled.jpg",
      alt: is ? "Gestir skála á veitingastaðnum" : "Guests raising a glass at the restaurant",
      title: is ? "Veitingastaður" : "Restaurant",
      text: is
        ? "Ferskt íslenskt hráefni í hlýlegu andrúmslofti."
        : "Fresh Icelandic ingredients in a warm and welcoming atmosphere.",
    },
    {
      href: is ? "/siglingar" : "/en/sailing",
      src: "/images/home/grimsey.jpg",
      alt: is ? "Grímsey á Steingrímsfirði" : "Grímsey island in Steingrímsfjörður",
      title: is ? "Siglingar" : "Boat Tours",
      text: is
        ? "Upplifðu Grímsey og lundana í sínu náttúrulega umhverfi."
        : "Discover Grímsey and observe puffins in their natural habitat.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd).replace(/</g, "\\u003c") }}
      />
      <IntroLoader />

      <section className="hmHero">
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
        <div className="hmHeroCopy">
          <h1>
            <span className="sr-only">Malarhorn Guesthouse: </span>
            <span className="hmLine">
              {is ? "Þar sem hafið, fjöllin og náttúran" : "Where the ocean, mountains and nature"}
            </span>{" "}
            <span className="hmLine">
              {is ? "skapa einstaka upplifun" : "create a truly unique experience"}
            </span>
          </h1>
          <div className="hmActions">
            <Link className="hmLink" href={is ? "/gisting" : "/en/accommodation"}>
              {is ? "Skoða gistingu" : "View rooms"}
            </Link>
          </div>
        </div>
      </section>

      <div className="hmDock">
        <AuroraForecast is={is} />
        <BookingSearch is={is} />
      </div>

      <section className="hmIntro">
        <h2>{is ? "Meira en bara gisting" : "More than a place to stay"}</h2>
        <p>
          {is
            ? "Á Malarhorni færðu rólega dvöl í einstöku umhverfi, persónulega þjónustu og aðgang að náttúrulífi sem fæst varla annars staðar."
            : "At Malarhorn, you get more than a place to stay: a peaceful retreat, personal service, and access to nature you will hardly find anywhere else."}
        </p>
        <Link className="hmLink" href={is ? "/um-okkur" : "/en/about"}>
          {is ? "Meira um okkur" : "More about us"}
        </Link>
      </section>

      <section className="hmBand">
        <div className="hmWrap">
          <div className="hmBandHead">
            <h2>{is ? "Njóttu dvalarinnar" : "Enjoy your stay"}</h2>
            <p>
              {is
                ? "Veitingastaðurinn og siglingarnar eru aðeins opin á sumrin."
                : "The restaurant and sailing trips are summer only."}
            </p>
          </div>
          <div className="hmCards">
            {services.map((s) => (
              <Link className="hmCard" key={s.href} href={s.href}>
                <div className="hmCardImg">
                  <Image src={s.src} alt={s.alt} fill sizes="(max-width: 800px) 100vw, 33vw" />
                </div>
                <div className="hmCardBody">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="hmLink">{is ? "Skoða" : "View"}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hmVillage">
        <div className="hmWrap hmPlace">
          <div>
            <h2>{is ? "Þorpið við fjörðinn" : "The Village by the Fjord"}</h2>
            <p>
              {is
                ? "Drangsnes er lítið sjávarþorp við Steingrímsfjörð á Ströndum, þar sem náttúran, hafið og kyrrðin eru hluti af daglegu lífi. Þorpið á sér langa sögu og sterkar rætur í sjávarútvegi."
                : "Drangsnes is a small fishing village on the shores of Steingrímsfjörður in the Strandir region, where nature, the ocean and tranquillity are part of everyday life. The village has a rich history and deep roots in Iceland’s fishing traditions."}
            </p>
          </div>
          <IcelandMap is={is} />
        </div>
        <div className="hmWrap hmPair">
          <div className="hmPhoto">
            <Image
              src="/images/home/village-grimsey.jpg"
              alt={is ? "Drangsnes og Grímsey séð úr lofti" : "Aerial view of Drangsnes with Grímsey island beyond"}
              fill
              sizes="(max-width: 800px) 100vw, 62vw"
            />
          </div>
          <div className="hmPhoto">
            <Image
              src="/images/home/village-fog.jpg"
              alt={is ? "Drangsnes í þoku við sjóinn" : "Drangsnes in the mist beside the sea"}
              fill
              sizes="(max-width: 800px) 100vw, 38vw"
            />
          </div>
        </div>
      </section>

      <section className="hmWrap hmPots">
        <div className="hmPhoto">
          <Image
            src="/images/home/hot-tub-sunset.jpg"
            alt={is ? "Heitur pottur við sjóinn í sólarlagi" : "Seaside hot pot at sunset"}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2>{is ? "Upplifðu heitu pottana á Drangsnesi" : "Experience the Drangsnes Hot Tubs"}</h2>
          <p>
            {is
              ? "Njóttu slökunar í heitu pottunum við sjávarsíðuna á Drangsnesi með fallegu útsýni yfir hafið og Grímsey."
              : "Relax in the geothermal hot tubs by the sea in Drangsnes, with beautiful views of the ocean and Grímsey island."}
          </p>
          <BookingLink className="hmBtn">{is ? "Bóka gistingu" : "Book your stay"}</BookingLink>
        </div>
      </section>

      <section className="hmWrap hmGift">
        <div className="hmGiftCopy">
          <h2>{is ? "Gefðu dvöl á Malarhorni" : "Give the Gift of a Stay at Malarhorn"}</h2>
          <p>
            {is
              ? "Gjafabréf fyrir tvo í notalega gistingu á Malarhorni, í eina eða tvær nætur."
              : "Treat someone to a relaxing getaway with a gift voucher for a one- or two-night stay for two at Malarhorn."}
          </p>
          <Link className="hmBtn hmBtnLight" href={is ? "/gjafakort" : "/en/giftcard"}>
            {is ? "Skoða gjafabréf" : "View gift cards"}
          </Link>
        </div>
        <div className="hmGiftImg">
          <Image
            src="/images/home/malarhorn-aerial.jpg"
            alt={is ? "Malarhorn og nágrenni séð úr lofti" : "Aerial view of Malarhorn Guesthouse and its surroundings"}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>
    </>
  );
}
