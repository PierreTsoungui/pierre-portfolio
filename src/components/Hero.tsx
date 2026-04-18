import profileImage from "../assets/profile.png";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-hello">
          Hallo<span>.</span>
        </p>

        {/* Linie und Name in einer Zeile */}
        <div className="hero-name-row">
          <div className="hero-line"></div>
          <p className="hero-name">Ich bin Pierre</p>
        </div>

        <h1 className="hero-title">Informatikstudent</h1>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            Projekt
          </a>
          <a href="#experience" className="btn btn-secondary">
            Lebenslauf
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <span className="hero-angle hero-angle-left">&lt;</span>
        <div className="hero-ring"></div>
        <img src={profileImage} alt="Pierre" className="hero-image" />
        <span className="hero-angle hero-angle-right">&gt;</span>
      </div>
    </section>
  );
}

export default Hero;