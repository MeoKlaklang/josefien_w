import { useState } from "react";
import "./ApproachSection.css";

const slides = [
	{
		image: "/images/plant2.jpeg",
		text1:
			"Iedereen heeft een eigen verhaal en brengt eigen ervaringen, vragen en moeilijkheden mee. Elke persoon en elke hulpvraag is anders. Daarom geloof ik niet in een standaardaanpak, maar vertrekken we vanuit jouw verhaal en wat jij nodig hebt. Samen onderzoeken we wat er speelt, welke ervaringen en patronen meespelen en wat jou kan helpen om verder te komen.",
		text2:
			"Ik vind het belangrijk dat therapie een plek is waar je je gehoord en op je gemak voelt, waar je jezelf kan zijn en waar alles wat je bezighoudt bespreekbaar mag worden. Ook moeilijke, persoonlijke of kwetsbare thema's krijgen daarbij de ruimte.",
	},
	{
		image: "/images/plant1.jpeg",
		text1:
			"Therapie is voor mij een samenwerking waarin we stap voor stap op zoek gaan naar meer inzicht en mogelijkheden. Soms doen we dat door stil te staan bij wat je ervaart en bepaalde dingen beter te begrijpen, op andere momenten gaan we concreet aan de slag en verkennen we nieuwe manieren om met moeilijkheden om te gaan.",
		text2: "De begeleiding stemmen we steeds af op wie jij bent, wat je nodig hebt en wat voor jou haalbaar is.",
	},
];

function ApproachSection() {
	const [currentSlide, setCurrentSlide] = useState(0);

	const nextSlide = () => {
		setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
	};

	const previousSlide = () => {
		setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
	};

	const slide = slides[currentSlide];

	return (
		<section className="approach-section">
			<div className="approach-container container">
				<h2 className="approach-title">Hoe gaan we aan de slag?</h2>

				<div className="approach-slider">
					<button type="button" className="approach-arrow approach-arrow-left" onClick={previousSlide} aria-label="Vorige slide">
						←
					</button>

					<div className="approach-cards">
						{slides.map((slide, index) => (
							<div key={index} className={`approach-card ${currentSlide === index ? "active" : ""}`} aria-hidden={currentSlide !== index}>
								<div className="approach-image">
									<img src={slide.image} alt="Sfeerbeeld van de psychologische praktijk" />
								</div>

								<div className="approach-content">
									<div className="approach-copy">
										<p>{slide.text1}</p>
										<p>{slide.text2}</p>
									</div>

									<a href="/werkwijze" className="approach-button" tabIndex={currentSlide === index ? 0 : -1}>
										<span>Meer over mijn werkwijze</span>
										<span>→</span>
									</a>
								</div>
							</div>
						))}
					</div>

					<button type="button" className="approach-arrow approach-arrow-right" onClick={nextSlide} aria-label="Volgende slide">
						→
					</button>
				</div>

				<div className="approach-dots">
					{slides.map((_, index) => (
						<button type="button" key={index} className={`approach-dot ${currentSlide === index ? "active" : ""}`} onClick={() => setCurrentSlide(index)} aria-label={`Ga naar slide ${index + 1}`} aria-pressed={currentSlide === index} />
					))}
				</div>

				<div className="approach-together">
					<span>samen!</span>
				</div>
			</div>
		</section>
	);
}

export default ApproachSection;
