import "./AboutPage.css";

function AboutPage() {
	return (
		<main className="about-page">
			<section className="about-hero">
				<div className="container">
					<div className="about-title-row">
						<h1>Over mij</h1>

						<p className="about-role">
							<span>Ik ben Josefien, het gezicht achter De Jowa.</span>
						</p>
					</div>

					<div className="about-main-grid">
						<div className="about-photo">
							<img src="/images/josefien-profiel.jpeg" alt="Josefien, klinisch psycholoog bij De Jowa" />
						</div>

						<div className="about-text">
							<p>
								Aan de KU Leuven behaalde ik mijn masterdiploma in de klinische psychologie, met afstudeerrichting volwassenen en ouderen. Sindsdien blijf ik me verder verdiepen en bijscholen, zodat ik mijn kennis en vaardigheden verder kan
								ontwikkelen en mijn begeleiding kan afstemmen op verschillende hulpvragen. Zo verdiep ik me onder andere in Acceptance and Commitment Therapy (ACT) en emotiegerichte relatietherapie (EFT). Ook EMDR, een vorm van traumatherapie, zal in
								de toekomst deel uitmaken van mijn verdere opleidingstraject.
							</p>

							<p>
								Naast mijn zelfstandige praktijk werk ik deeltijds in een Centrum voor Geestelijke Gezondheidszorg (CGG). Daar begeleid ik mensen met uiteenlopende achtergronden en hulpvragen. Die ervaring biedt me de mogelijkheid om met
								verschillende moeilijkheden en levensverhalen in aanraking te komen en mijn kijk op psychologische begeleiding verder te verruimen.
							</p>

							<p>
								In mijn werk vind ik het belangrijk om met een open blik naar mensen te kijken en verder te kijken dan de klachten of moeilijkheden waarmee iemand zich aanmeldt. Iedereen brengt een eigen verhaal en ervaringen mee. Ik vind het dan ook
								belangrijk om aandacht te hebben voor de persoon achter de hulpvraag en samen te zoeken naar wat aansluit bij diens noden en behoeften.
							</p>

							<p>
								Een open en respectvolle samenwerking vormt daarbij de basis. Feedback krijgt hierin een belangrijke plaats. Ik vind het waardevol om te horen hoe iemand de begeleiding ervaart en sta hier ook bewust bij stil. Door hierover in gesprek
								te gaan en kritisch naar mijn eigen handelen te kijken, blijf ik mezelf als psycholoog verder ontwikkelen.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* OPLEIDING EN ERKENNING */}

			<section className="about-details">
				<div className="about-details-inner container">
					<div className="about-detail-column">
						<h2>Opleiding</h2>

						<div className="about-detail-row">
							<p>
								Master in de klinische psychologie
								<br />
								Volwassenen en ouderen
							</p>

							<span>KU Leuven</span>
						</div>
					</div>

					<div className="about-detail-column">
						<h2>Erkenning</h2>

						<div className="about-detail-row">
							<p>Ondernemingsnummer</p>
							<span>1020.863.929</span>
						</div>

						<div className="about-detail-row">
							<p>Visumnummer</p>
							<span>506343</span>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}

export default AboutPage;
