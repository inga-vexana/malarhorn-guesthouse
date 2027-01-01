const distances = [
  { km: 33, is: "frá Hólmavík", en: "from Hólmavík" },
  { km: 235, is: "frá Ísafirði", en: "from Ísafjörður" },
  { km: 264, is: "frá Reykjavík", en: "from Reykjavík" },
  { km: 360, is: "frá Akureyri", en: "from Akureyri" },
];

/** Outline of Iceland with a pin on Drangsnes, and driving distances below. */
export default function IcelandMap({ is }: { is: boolean }) {
  return (
    <div>
      <svg
        className="hmMap"
        viewBox="0 0 1830 1260"
        role="img"
        aria-label={is ? "Kort af Íslandi með merki á Drangsnesi á Ströndum" : "Map of Iceland with a pin on Drangsnes in the Strandir region"}
      >
        <image href="/images/home/iceland-map.svg" width="1830" height="1260" />
        <g transform="translate(525 366) scale(3)">
          <path d="M0 0c-3-9.5-20-23-20-39a20 20 0 1 1 40 0c0 16-17 29.5-20 39Z" />
          <circle cy="-39" r="7" />
        </g>
      </svg>
      <dl className="hmDistances">
        {distances.map((d) => (
          <div key={d.en}>
            <dt>{is ? d.is : d.en}</dt>
            <dd>{d.km} km</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
