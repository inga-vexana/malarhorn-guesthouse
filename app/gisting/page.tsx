"use client";

import { useSafeLang } from "../components/LangContext";
import { PageHeader, RoomCarousel } from "../components/shared";
import { rooms_data } from "../lib/constants";
import { BookingLink } from "../components/BookingLink";

export default function AccommodationPage() {
  const { lang } = useSafeLang();
  const is = lang === "is";

  return (
    <>
      <PageHeader
        eyebrow={is ? "Gisting við hafið" : "Stay with us"}
        title={is ? "Gisting" : "Accommodation"}
        text={
          is
            ? "Frá notalegum tveggja manna herbergjum til rúmgóðra fjölskylduíbúða."
            : "From cozy twin rooms to spacious family apartments, every space at Malarhorn is warm and welcoming."
        }
      />

      <section className="roomsSec">
        <div className="roomsGrid">
          {rooms_data[lang].map((room) => {
            const [size, guests, ...features] = room.tags;
            return (
              <article className="roomCard" key={room.name}>
                <RoomCarousel imgs={room.imgs} />
                <div className="roomBody">
                  <div className="rty">{room.type}</div>
                  <h2 className="roomName">{room.name}</h2>
                  <p className="roomText">{room.text}</p>
                  <ul className="roomFeatures">
                    {features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="roomFoot">
                    <span className="roomMeta">
                      {size} &middot; {guests}
                    </span>
                    <BookingLink className="bp">{is ? "Bóka" : "Book"}</BookingLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="si2" style={{ maxWidth: "720px" }}>
          <h2 className="st">
            {is ? "Morgunverður og eldunaraðstaða" : "Breakfast and cooking facilities"}
          </h2>
          <p className="rd" style={{ marginBottom: "1.2rem" }}>
            {is
              ? "Morgunverður er ekki í boði frá 1. október og fram að næsta sumri."
              : "Breakfast is not available from October 1 until next summer."}
          </p>
          <p className="rd">
            {is
              ? "Gestir Malarhorns hafa aðgang að sameiginlegri eldunaraðstöðu þar sem hægt er að útbúa eigin máltíðir. Eldunaraðstaðan er staðsett á fyrstu hæð í Malarkaffi og er aðgengileg öllum gestum."
              : "Guests of Malarhorn have access to a shared cooking facility where you can prepare your own meals. The kitchen is located on the first floor of Malarkaffi and is available to all guests."}
          </p>
        </div>
      </section>
    </>
  );
}
