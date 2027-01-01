"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { getBookingUrl } from "../lib/booking-url";

type Room = { adults: number; ages: (number | null)[] };
type Panel = "dates" | "guests";

const MAX_ROOMS = 6;
const MAX_PER_ROOM = 6;
const MAX_CHILD_AGE = 17;
const MONTHS_AHEAD = 18;
const DAY = 24 * 60 * 60 * 1000;

const TEXT = {
  is: {
    region: "Leita að lausum herbergjum",
    title: "Bókaðu beint hjá okkur",
    intro: "Sjáðu laus herbergi og bókaðu á öruggri bókunarsíðu.",
    perks: ["Frítt þráðlaust net", "Heitir pottar í göngufæri", "Morgunverður á sumrin"],
    dates: "Dagsetningar",
    guests: "Gestir",
    code: "Kóði",
    haveCode: "Ég er með kóða",
    submit: "Leita",
    pickIn: "Veldu komudag",
    pickOut: "Veldu brottfarardag",
    previous: "Fyrri mánuður",
    next: "Næsti mánuður",
    close: "Loka",
    room: "Herbergi",
    adults: "Fullorðnir",
    children: "Börn",
    childAge: "Aldur barns",
    choose: "Veldu",
    fewer: "Fækka",
    more: "Fjölga",
    addRoom: "Bæta við herbergi",
    removeRoom: "Fjarlægja",
    done: "Áfram",
    agesMissing: "Veldu aldur allra barna.",
    days: ["sun", "mán", "þri", "mið", "fim", "fös", "lau"],
    months: [
      "janúar", "febrúar", "mars", "apríl", "maí", "júní",
      "júlí", "ágúst", "september", "október", "nóvember", "desember",
    ],
    shortMonths: ["jan", "feb", "mar", "apr", "maí", "jún", "júl", "ágú", "sep", "okt", "nóv", "des"],
  },
  en: {
    region: "Search for available rooms",
    title: "Book direct with us",
    intro: "See available rooms and book on our secure booking page.",
    perks: ["Free Wi-Fi", "Hot tubs within walking distance", "Breakfast in summer"],
    dates: "Dates",
    guests: "Guests",
    code: "Promo code",
    haveCode: "I have a code",
    submit: "Search",
    pickIn: "Choose your check-in date",
    pickOut: "Choose your check-out date",
    previous: "Previous month",
    next: "Next month",
    close: "Close",
    room: "Room",
    adults: "Adults",
    children: "Children",
    childAge: "Age of child",
    choose: "Choose",
    fewer: "Fewer",
    more: "More",
    addRoom: "Add a room",
    removeRoom: "Remove",
    done: "Done",
    agesMissing: "Choose the age of every child.",
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ],
    shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
};

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const addMonths = (date: Date, months: number) =>
  new Date(date.getFullYear(), date.getMonth() + months, 1);

const CALENDAR_ICON = (
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 2.5V7M16 2.5V7" />
  </>
);

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** The booking card: dates, guests and a promo code. Opens the search on Bookvisit's booking page. */
export default function BookingSearch({ is }: { is: boolean }) {
  const t = is ? TEXT.is : TEXT.en;
  const form = useRef<HTMLFormElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [today, setToday] = useState<Date | null>(null);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [rooms, setRooms] = useState<Room[]>([{ adults: 2, ages: [] }]);
  const [code, setCode] = useState("");
  const [codeShown, setCodeShown] = useState(false);
  // Which date the next click in the calendar sets
  const [picking, setPicking] = useState<"in" | "out">("in");
  const [open, setOpen] = useState<Panel | null>(null);
  const [agesMissing, setAgesMissing] = useState(false);

  // The page is built ahead of time, so the dates are set in the browser:
  // the next weekend, Friday to Sunday.
  useEffect(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const friday = addDays(start, (5 - start.getDay() + 7) % 7 || 7);
    setToday(start);
    setCheckIn(friday);
    setCheckOut(addDays(friday, 2));
    setMonth(addMonths(friday, 0));
  }, []);

  function close() {
    form.current?.querySelector<HTMLElement>(`[data-field="${open}"]`)?.focus();
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    panel.current?.focus({ preventScroll: true });
    const onPointerDown = (event: PointerEvent) => {
      if (!form.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function toggle(next: Panel) {
    if (open === next) return setOpen(null);
    if (checkIn) setMonth(addMonths(checkIn, 0));
    setPicking("in");
    setOpen(next);
  }

  function pick(date: Date) {
    if (picking === "out" && checkIn && date > checkIn) {
      setCheckOut(date);
      close();
      return;
    }
    setCheckIn(date);
    setCheckOut(addDays(date, 1));
    setPicking("out");
  }

  function updateRoom(index: number, change: Partial<Room>) {
    setRooms(rooms.map((room, i) => (i === index ? { ...room, ...change } : room)));
    setAgesMissing(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!checkIn || !checkOut) return;
    if (rooms.some((room) => room.ages.includes(null))) {
      setAgesMissing(true);
      setOpen("guests");
      return;
    }
    const url = new URL(getBookingUrl());
    url.searchParams.set("year", String(checkIn.getFullYear()));
    url.searchParams.set("month", String(checkIn.getMonth() + 1));
    url.searchParams.set("day", String(checkIn.getDate()));
    url.searchParams.set("nrnights", String(Math.round((checkOut.getTime() - checkIn.getTime()) / DAY)));
    // Bookvisit's format: two adults with a five-year-old, and one adult, is "a2_c5|a1".
    url.searchParams.set(
      "roomConfig",
      rooms.map((room) => [`a${room.adults}`, ...room.ages.map((age) => `c${age}`)].join("_")).join("|"),
    );
    url.searchParams.set("culture", is ? "is-IS" : "en-GB");
    url.searchParams.set("currency", "ISK");
    if (code.trim()) url.searchParams.set("promoCode", code.trim());
    window.location.href = url.toString();
  }

  function shortDate(date: Date | null) {
    if (!date) return "\u00a0";
    const day = t.days[date.getDay()];
    const name = t.shortMonths[date.getMonth()];
    return is ? `${day} ${date.getDate()}. ${name}` : `${day} ${date.getDate()} ${name}`;
  }

  function longDate(date: Date) {
    const name = t.months[date.getMonth()];
    return `${date.getDate()}${is ? "." : ""} ${name} ${date.getFullYear()}`;
  }

  const guestCount = rooms.reduce((sum, room) => sum + room.adults + room.ages.length, 0);
  const guestText = is
    ? `${guestCount} ${guestCount % 10 === 1 && guestCount !== 11 ? "gestur" : "gestir"} · ${rooms.length} herbergi`
    : `${guestCount} ${guestCount === 1 ? "guest" : "guests"} · ${rooms.length} ${rooms.length === 1 ? "room" : "rooms"}`;

  const panelTitle = open === "guests" ? t.guests : picking === "in" ? t.pickIn : t.pickOut;

  const field = (name: Panel, label: string, value: string, icon: ReactNode) => (
    <button
      type="button"
      className="hmField"
      data-field={name}
      aria-haspopup="dialog"
      aria-expanded={open === name}
      onClick={() => toggle(name)}
    >
      <Icon>{icon}</Icon>
      <span className="sr-only">{label}: </span>
      <span className="hmFieldValue">{value}</span>
      <Icon>
        <path d="m5 9 7 7 7-7" />
      </Icon>
    </button>
  );

  const stepper = (label: string, value: number, min: number, max: number, set: (value: number) => void) => (
    <div className="hmStepper">
      <span>{label}</span>
      <button type="button" aria-label={`${t.fewer}: ${label}`} disabled={value <= min} onClick={() => set(value - 1)}>
        −
      </button>
      <output>{value}</output>
      <button type="button" aria-label={`${t.more}: ${label}`} disabled={value >= max} onClick={() => set(value + 1)}>
        +
      </button>
    </div>
  );

  const calendar = (first: Date) => {
    const blanks = (first.getDay() + 6) % 7;
    const length = addDays(addMonths(first, 1), -1).getDate();
    return (
      <div className="hmMonth" key={first.getTime()}>
        <p>
          {t.months[first.getMonth()]} {first.getFullYear()}
        </p>
        <div className="hmDays">
          {[1, 2, 3, 4, 5, 6, 0].map((day) => (
            <span key={day} className="hmWeekday" aria-hidden="true">
              {t.days[day]}
            </span>
          ))}
          {Array.from({ length }, (_, i) => {
            const date = addDays(first, i);
            const time = date.getTime();
            const edge = time === checkIn?.getTime() || time === checkOut?.getTime();
            const between = !!checkIn && !!checkOut && date > checkIn && date < checkOut;
            return (
              <button
                key={i}
                type="button"
                className={edge ? "hmDayEdge" : between ? "hmDayBetween" : undefined}
                style={i === 0 ? { gridColumnStart: blanks + 1 } : undefined}
                aria-label={longDate(date)}
                aria-pressed={edge}
                disabled={!today || date < today}
                onClick={() => pick(date)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <form
      className="hmSearch"
      ref={form}
      role="search"
      aria-label={t.region}
      onSubmit={submit}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) close();
      }}
    >
      <div className="hmSearchHead">
        <span className="hmSearchIcon">
          <Icon>{CALENDAR_ICON}</Icon>
        </span>
        <div>
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
      </div>

      <div className="hmFields">
        {field("dates", t.dates, checkIn ? `${shortDate(checkIn)} – ${shortDate(checkOut)}` : "\u00a0", CALENDAR_ICON)}
        {field(
          "guests",
          t.guests,
          guestText,
          <>
            <circle cx="12" cy="7.5" r="4" />
            <path d="M4.5 20.5c0-4 3-6 7.5-6s7.5 2 7.5 6z" />
          </>,
        )}
        <button type="submit" className="hmSearchBtn">
          {t.submit}
        </button>

        {open && (
          <div
            className={`hmPanel ${open === "guests" ? "hmPanelGuests" : ""}`}
            ref={panel}
            role="dialog"
            aria-label={panelTitle}
            tabIndex={-1}
          >
            <div className="hmPanelHead">
              <strong>{panelTitle}</strong>
              <button type="button" aria-label={t.close} onClick={close}>
                ×
              </button>
            </div>

            {open === "guests" ? (
              <>
                {rooms.map((room, index) => (
                  <fieldset className="hmRoom" key={index}>
                    <legend>
                      {t.room} {index + 1}
                    </legend>
                    {rooms.length > 1 && (
                      <button
                        type="button"
                        className="hmTextBtn hmRoomRemove"
                        aria-label={`${t.removeRoom}: ${t.room} ${index + 1}`}
                        onClick={() => setRooms(rooms.filter((_, i) => i !== index))}
                      >
                        {t.removeRoom}
                      </button>
                    )}
                    {stepper(t.adults, room.adults, 1, MAX_PER_ROOM - room.ages.length, (adults) =>
                      updateRoom(index, { adults }),
                    )}
                    {stepper(t.children, room.ages.length, 0, MAX_PER_ROOM - room.adults, (count) =>
                      updateRoom(index, {
                        ages: count > room.ages.length ? [...room.ages, null] : room.ages.slice(0, count),
                      }),
                    )}
                    {room.ages.map((age, child) => (
                      <label className="hmAge" key={child}>
                        <span>
                          {t.childAge} {child + 1}
                        </span>
                        <select
                          value={age ?? ""}
                          aria-invalid={agesMissing && age === null}
                          onChange={(event) =>
                            updateRoom(index, {
                              ages: room.ages.map((old, i) =>
                                i !== child ? old : event.target.value === "" ? null : Number(event.target.value),
                              ),
                            })
                          }
                        >
                          <option value="">{t.choose}</option>
                          {Array.from({ length: MAX_CHILD_AGE + 1 }, (_, years) => (
                            <option key={years} value={years}>
                              {years}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </fieldset>
                ))}
                {agesMissing && (
                  <p className="hmPanelError" role="alert">
                    {t.agesMissing}
                  </p>
                )}
                <div className="hmPanelFoot">
                  <button
                    type="button"
                    className="hmTextBtn"
                    disabled={rooms.length >= MAX_ROOMS}
                    onClick={() => setRooms([...rooms, { adults: 2, ages: [] }])}
                  >
                    {t.addRoom}
                  </button>
                  <button type="button" className="hmDone" onClick={close}>
                    {t.done}
                  </button>
                </div>
              </>
            ) : (
              month &&
              today && (
                <div className="hmMonths">
                  <button
                    type="button"
                    className="hmMonthNav hmMonthPrev"
                    aria-label={t.previous}
                    disabled={month <= today}
                    onClick={() => setMonth(addMonths(month, -1))}
                  >
                    ‹
                  </button>
                  {calendar(month)}
                  {calendar(addMonths(month, 1))}
                  <button
                    type="button"
                    className="hmMonthNav hmMonthNext"
                    aria-label={t.next}
                    disabled={month >= addMonths(today, MONTHS_AHEAD)}
                    onClick={() => setMonth(addMonths(month, 1))}
                  >
                    ›
                  </button>
                </div>
              )
            )}
          </div>
        )}
      </div>

      <div className="hmCode">
        {codeShown ? (
          <label>
            <span>{t.code}</span>
            <input
              value={code}
              autoComplete="off"
              autoFocus
              spellCheck={false}
              onChange={(event) => setCode(event.target.value)}
            />
          </label>
        ) : (
          <button type="button" className="hmTextBtn" onClick={() => setCodeShown(true)}>
            {t.haveCode}
          </button>
        )}
      </div>

      <ul className="hmPerks">
        {t.perks.map((perk) => (
          <li key={perk}>
            <Icon>
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </Icon>
            {perk}
          </li>
        ))}
      </ul>
    </form>
  );
}
