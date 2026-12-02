import Image from "next/image";

const occasions = [
  {
    title: "Árshátíðir og starfsmannaferðir",
    text: "Breytið um umhverfi og njótið góðra stunda með samstarfsfólki, hvort sem tilefnið er árshátíð, vinnuferð eða hópefli.",
  },
  {
    title: "Vina- og fjölskylduferðir",
    text: "Komið saman, njótið samverunnar og skapið góðar minningar í fallegu umhverfi á Ströndum.",
  },
  {
    title: "Félags- og hópferðir",
    text: "Malarhorn hentar vel fyrir kvenfélög, saumaklúbba, gönguhópa, félagasamtök og aðra minni hópa sem vilja gera sér glaðan dag og njóta samverunnar.",
  },
];

export default function GroupsOccasions() {
  return (
    <section className="gp-sec gp-sec-alt" aria-labelledby="gp-occasions-title">
      <div className="gp-in">
        <div className="gp-split gp-split-reverse">
          <div className="gp-body">
            <h2 id="gp-occasions-title" className="st">
              Það þarf ekki alltaf stórt tilefni.
            </h2>
            <p className="gp-lead">
              Helgi á Drangsnesi er tilvalin fyrir hópa sem vilja koma saman, gera sér glaðan dag og
              upplifa eitthvað nýtt. Hvort sem tilefnið er sérstakur viðburður, árleg hópferð eða
              einfaldlega löngun til að eyða tíma saman, þá býður Malarhorn upp á notalega umgjörð
              fyrir góðar stundir í fallegu umhverfi.
            </p>
          </div>
          <div className="gp-photo gp-photo-wide">
            <Image
              src="/hopar-drangsnes-loftmynd.webp"
              alt="Loftmynd af þorpinu Drangsnesi við sjóinn í þoku"
              fill
              sizes="(max-width: 900px) 100vw, 560px"
              className="ct-cover"
            />
          </div>
        </div>
        <ul className="gp-occasions">
          {occasions.map((o) => (
            <li key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
