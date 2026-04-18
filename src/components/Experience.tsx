function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-header">
        <h2>Werdegang</h2>
        <p>
          Mein bisheriger Bildungsweg und berufliche Erfahrungen
        </p>
      </div>

      <div className="timeline">

        {/* Studium */}
        <div className="timeline-item left">
          <div className="timeline-content">
            <h4>Bachelor of Science</h4>
            <h5>Technische Hochschule Mittelhessen</h5>
            <span>04.2023 - heute</span>
            <p>
              Informatik-Studium mit Schwerpunkt Softwareentwicklung und Einführung in Künstliche Intelligenz.
            </p>
          </div>
        </div>

        {/* Abitur */}
        <div className="timeline-item right">
          <div className="timeline-content">
            <h4>Baccalauréat Scientifique</h4>
            <h5>Lycée d'Afanoyoa</h5>
            <span>2013 - 2019</span>
            <p>
              Wissenschaftliches Abitur mit Schwerpunkt Mathematik und Naturwissenschaften.
            </p>
          </div>
        </div>

        {/* Tutor */}
        <div className="timeline-item left">
          <div className="timeline-content">
            <h4>Tutor für Informatik-Projekt</h4>
            <h5>Technische Hochschule Mittelhessen</h5>
            <span>10.2025 - heute</span>

            <ul>
              <li>Überarbeitung von Aufgabenstellungen und User Stories</li>
              <li>Unterstützung bei OpenLab-Terminen</li>
              <li>Sichtung der abgegebenen Projektarbeiten nach einem festen Bewertungsschema</li>
              <li>Teilnahme an mündlichen Prüfungen</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;