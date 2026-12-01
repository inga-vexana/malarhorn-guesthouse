import { GROUPS_EMAIL } from "../../lib/contact-config";

export default function GroupsCta() {
  return (
    <section className="gp-cta" id="fyrirspurn" aria-labelledby="gp-cta-title">
      <div className="gp-cta-in">
        <h2 id="gp-cta-title">Ertu að skipuleggja ferð fyrir hóp?</h2>
        <p>
          Við tökum vel á móti fyrirspurnum frá hópum og aðstoðum ykkur við að kanna hvaða
          möguleikar henta best fyrir ykkar tilefni.
        </p>
        <div className="gp-form-card gp-mail-card">
          <p className="gp-mail-label">Bókanir og fyrirspurnir hópa</p>
          <a className="gp-mail-link" href={`mailto:${GROUPS_EMAIL}`}>
            {GROUPS_EMAIL}
          </a>
          <p className="gp-mail-note">
            Sendu okkur tölvupóst og segðu okkur frá hópnum, fjölda gesta, fyrirhuguðum
            dagsetningum og því sem þið hafið í huga. Við svörum eins fljótt og við getum.
          </p>
        </div>
      </div>
    </section>
  );
}
