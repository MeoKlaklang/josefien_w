import "./ReachabilitySection.css";

function ReachabilitySection() {
  return (
    <section className="reachability-section">
      <div className="reachability-inner container">

        <div className="reachability-content">
          <span className="reachability-eyebrow">
            Praktisch
          </span>

          <h2 className="reachability-title">
            Goed bereikbaar in <span>Herent</span>
          </h2>

          <p className="reachability-intro">
            De praktijk bevindt zich in Herent en is bereikbaar met de wagen
            en het openbaar vervoer. Hieronder vind je alle praktische
            informatie om je bezoek rustig te kunnen plannen.
          </p>

          <div className="reachability-options">

            <div className="reachability-item">
              <div>
                <h3>Locatie</h3>

                <p>
                  <strong>De Jowa</strong>
                  <br />
                  Mechelsesteenweg 500A
                  <br />
                  3020 Herent
                </p>
              </div>
            </div>

            <div className="reachability-item">
              <div>
                <h3>Met de wagen</h3>

                <p>
                  De praktijk is vlot bereikbaar met de wagen.
                  In de omgeving van de praktijk kan je parkeren op straat.
                  Houd rekening met de plaatselijke parkeerregels en
                  eventuele parkeerbeperkingen.
                </p>
              </div>
            </div>

            <div className="reachability-item">
              <div>
                <h3>Openbaar vervoer</h3>

                <p>
                  De praktijk is ook bereikbaar met het openbaar vervoer.
                  Bushalte ‘Herent Dorp’ bevindt zich op 3 minuten wandelen.
                  Het station van Herent ligt op ongeveer 9 minuten wandelen.
                </p>
              </div>
            </div>

          </div>

          <a
            href="/contact"
            className="reachability-button"
          >
            <span>Bekijk contactgegevens</span>
            <span>→</span>
          </a>
        </div>

        <div className="reachability-visual">

          <div className="reachability-map">

            <iframe
              title="Locatie psychologische praktijk De Jowa"
              src="https://maps.google.com/maps?q=Mechelsesteenweg%20500A%2C%203020%20Herent%2C%20Belgium&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Mechelsesteenweg+500A,+3020+Herent,+Belgium"
            target="_blank"
            rel="noopener noreferrer"
            className="reachability-map-link"
          >
            <span>Plan je route via Google Maps</span>
            <span>↗</span>
          </a>

          <div className="reachability-note">
            <span className="reachability-note-highlight">
              Goed om te weten
            </span>

            <p>
              Consultaties vinden enkel plaats op afspraak.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ReachabilitySection;