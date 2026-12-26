import "./WorkingMethodPage.css";

const steps = [
  {
    number: "1",
    title: "Kennismaken",
    text: "We starten met een eerste gesprek waarin we kennismaken en ruimte maken voor jouw verhaal. We staan stil bij wat je naar de praktijk brengt, wat je bezighoudt en waar je eventueel verandering in zou willen zien. Je hoeft daarbij nog niet precies te weten wat je nodig hebt of waar je naartoe wil. We bekijken wat je nodig hebt en of mijn manier van werken daarbij past.",
  },
  {
    number: "2",
    title: "Richting kiezen",
    text: "Daarna bepalen we samen waaraan we willen werken. Soms is dat meteen duidelijk, soms nemen we eerst de tijd om beter te begrijpen wat er aan de hand is. We staan stil bij je ervaringen, gedachten, gevoelens en gedrag, en bekijken welke factoren of patronen een rol spelen. Van daaruit zoeken we samen naar wat voor jou belangrijk is en waar je graag aandacht aan wil besteden.",
  },
  {
    number: "3",
    title: "Aan de slag",
    text: "Afhankelijk van je hulpvraag en wat op dat moment passend is, gaan we samen verder aan de slag. Soms ligt de nadruk op inzicht en begrip, soms op het verkennen van andere mogelijkheden of het oefenen van nieuwe manieren om met moeilijkheden om te gaan. Wanneer dit helpend is, kunnen ook oefeningen of opdrachten voor tussen de gesprekken aan bod komen.",
  },
  {
    number: "4",
    title: "Blijven afstemmen",
    text: "Tijdens het traject staan we regelmatig stil bij hoe je de begeleiding ervaart en of we nog op de goede weg zitten. Jouw feedback vind ik daarbij belangrijk. Wat helpt? Wat voelt minder passend? En waar is er misschien nood aan iets anders? Zo kunnen we de begeleiding blijven afstemmen op wat jij nodig hebt.",
  },
];

function WorkingMethodPage() {
  return (
    <div className="work-page">

      {/* HERO */}

      <section className="work-hero">
        <div className="work-hero-inner">

          <div className="work-hero-content">

            <h1>Werkwijze</h1>

            <p className="work-hero-subtitle">
              Begeleiding met aandacht voor{" "}
              <span>jouw verhaal.</span>
            </p>

            <div className="work-hero-copy">

              <p>
                Er is geen vast traject dat voor iedereen hetzelfde is.
                We bekijken onderweg wat aansluit bij jouw noden en
                mogelijkheden.
              </p>

              <p className="work-collaboration-quote">
                Therapie is werken aan jezelf.
                <br />
                <strong>
                  En dat werk hoef je niet alleen te doen.
                </strong>
              </p>

            </div>

          </div>

          <div className="work-hero-image">
            <img
              src="/images/sectie1.jpeg"
              alt="Rustige therapieruimte"
            />
          </div>

        </div>
      </section>


      {/* HOE VERLOOPT EEN TRAJECT? */}

      <section className="work-steps">

        <div className="work-steps-heading container">
          <h2>Hoe verloopt een traject?</h2>
        </div>

        <div className="work-steps-inner container">

          {steps.map((step) => (
            <article
              className="work-step-card"
              key={step.number}
            >
              <h2>{step.title}</h2>

              <p>{step.text}</p>

              <span className="work-step-number">
                {step.number}
              </span>
            </article>
          ))}

        </div>

      </section>


      {/* VOOR WIE? */}

      <section className="work-forwho">
        <div className="work-forwho-inner container">

          <div className="work-forwho-header">

            <h2>Voor wie?</h2>

            <p>
              Bij De Jowa kan je terecht met uiteenlopende psychische
              klachten, moeilijkheden en persoonlijke vragen. Dat kan
              gaan om iets waar je recent tegenaan loopt, maar evengoed
              om klachten of patronen die al langer deel uitmaken van
              je leven.
            </p>

            <p>
              De begeleiding richt zich op jongeren, volwassenen en koppels.
            </p>

          </div>


          {/* INDIVIDUELE BEGELEIDING */}

          <div className="work-guidance-grid">

            <article className="work-guidance-card">

              <h3>Individuele begeleiding</h3>

              <p>
                Of je nu worstelt met psychische klachten, terugkerende
                moeilijkheden ervaart, jezelf beter wil begrijpen of op
                zoek bent naar ondersteuning bij bepaalde gebeurtenissen
                of veranderingen: er is ruimte om samen te bekijken wat
                je bezighoudt.
              </p>

            </article>


            {/* BEGELEIDING VOOR KOPPELS */}

            <article className="work-guidance-card">

              <h3>Begeleiding voor koppels</h3>

              <p>
                Ook binnen een relatie kunnen moeilijkheden ontstaan
                waarvoor het niet altijd eenvoudig is om samen een weg
                te vinden. Denk aan terugkerende conflicten,
                communicatieproblemen, afstand, moeilijkheden rond
                vertrouwen of vragen over de toekomst van de relatie.
              </p>

              <p>
                Tijdens relatiegesprekken is er ruimte voor beide
                partners en hun perspectieven. We proberen beter te
                begrijpen wat er tussen jullie gebeurt, welke patronen
                zich herhalen en wat kan helpen om opnieuw tot meer
                verbinding en wederzijds begrip te komen.
              </p>

            </article>

          </div>

        </div>
      </section>


      {/* CTA */}

      <section className="work-cta">
        <div className="work-cta-inner container">

          <div>

            <span className="work-small-label">
              Eerste stap
            </span>

            <h2>
              Voelt deze manier van werken goed aan voor jou?
            </h2>

            <p>
              Tijdens een eerste gesprek bekijken we samen of mijn
              aanpak bij jouw noden past.
            </p>

          </div>

          <a href="/afspraak" className="work-cta-button">
            <span>Een eerste gesprek aanvragen</span>
            <span>→</span>
          </a>

        </div>
      </section>

    </div>
  );
}

export default WorkingMethodPage;