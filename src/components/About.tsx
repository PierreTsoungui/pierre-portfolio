import profileImage from "../assets/profile.png";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">

        {/* LINKER TEIL (TEXT) */}
        <div className="about-text">
          <h2>Über mich</h2>

          <p>
            Hi! Ich bin Pierre Junior Tsoungui, Informatikstudent mit Leidenschaft für Softwareentwicklung.
            Mein Fokus liegt auf Webentwicklung und künstlicher Intelligenz, wo ich kreative Ideen mit moderner Technologie verbinde.
          </p>

          <p>
            Neben meinen technischen Fähigkeiten lege ich großen Wert auf Teamarbeit, Kreativität und eigenständiges Arbeiten.
            Mein Ziel ist es, mich kontinuierlich weiterzuentwickeln und meine Leidenschaft in spannende Projekte einzubringen.
          </p>
        </div>

        {/* RECHTER TEIL (BILD) */}
        <div className="about-image">
          <img src={profileImage} alt="Pierre" />
        </div>

      </div>
    </section>
  );
}

export default About;