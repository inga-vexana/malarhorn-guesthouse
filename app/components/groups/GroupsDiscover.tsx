import Image from "next/image";

export default function GroupsDiscover() {
  return (
    <section className="gp-sec" aria-labelledby="gp-discover-title">
      <div className="gp-in gp-split">
        <figure className="gp-figure">
          <div className="gp-photo gp-photo-wide">
            <Image
              src="/hopar-pottar-solarlag.png"
              alt="Heitur pottur við sjóinn á Drangsnesi undir bleikum kvöldhimni með fjöllin handan fjarðarins"
              fill
              sizes="(max-width: 900px) 100vw, 620px"
              className="ct-cover"
            />
          </div>
          <figcaption>Heitu pottarnir við sjóinn á Drangsnesi</figcaption>
        </figure>
        <div className="gp-body">
          <h2 id="gp-discover-title" className="st">
            Meira en bara gisting.
          </h2>
          <p className="gp-lead">
            Drangsnes er lítið sjávarþorp á Ströndum með sinn einstaka sjarma. Hér er stutt í
            fallega náttúru, skemmtilegar gönguleiðir og heitu pottana við sjávarsíðuna. Drangsnes
            er tilvalinn staður til að hægja á sér, njóta samverunnar og upplifa það besta sem
            Strandir hafa upp á að bjóða.
          </p>
        </div>
      </div>
    </section>
  );
}
