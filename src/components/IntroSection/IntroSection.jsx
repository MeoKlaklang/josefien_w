import "./IntroSection.css";

function IntroSection() {
	return (
		<section className="intro-section">
			{/* BOVENSTE RIJ */}
			<div className="intro-top-row">
				<div className="intro-top-image">
					<img src="/images/sectie2.jpeg" alt="Rustige praktijkruimte" />
				</div>

				<div className="intro-top-content">
					<h2 className="intro-heading">Psycholoog te Herent</h2>

					<div className="intro-copy">
						<p>
							Bij <strong>De Jowa</strong> kan je terecht voor psychologische begeleiding bij uiteenlopende hulpvragen. Of je nu nood hebt aan ondersteuning tijdens een moeilijke periode, al langer met bepaalde klachten of moeilijkheden worstelt, of
							meer inzicht wil krijgen in jezelf en je functioneren: samen bekijken we wat helpend kan zijn voor jou.
						</p>

						<p>
							Welke vragen je ook meebrengt, je bent welkom.Je hoeft het niet alleen te zoeken,<strong>we veretrekken vanuit jouw noden</strong> en stemmen de begeleding daarop af.
						</p>
					</div>

					<p className="intro-quote">
						Samen staan we stil bij wat er speelt
						<br />
						en bekijken we wat jij nodig hebt om
						<br />
						<span>stap voor stap</span> verder te kunnen.
					</p>

					<a href="/over-mij" className="intro-button">
						<span>Leer me beter kennen</span>
						<span className="intro-button-arrow">→</span>
					</a>
				</div>
			</div>
		</section>
	);
}

export default IntroSection;
