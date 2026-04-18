import { useRef, useState } from "react";
import recipeImg from "../assets/recipe.png";
import secureNotesImg from "../assets/secure-notes.png";
import loxCompilerImg from "../assets/LoxCompiler.png";
import njvmImg from "../assets/njvm.png";
import simonImg from "../assets/simon.png";
import quizImg from "../assets/quiz.png";

type Project = {
  title: string;
  shortDescription: string;
  fullDescription: string;
  tech: string[];
  github?: string;
  demo?: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "Recipe App",
    shortDescription: "Fullstack-Webanwendung zur Verwaltung und Freigabe von Rezepten.",
    fullDescription:
      "Fullstack-Webanwendung mit Angular und Spring Boot zur Verwaltung von Rezepten. Der Fokus liegt auf Sicherheit, sauberer Softwarearchitektur und moderner Fullstack-Entwicklung. Docker ist bereits integriert, eine CI/CD-Pipeline wird aktuell ergänzt.",
    tech: [
      "Angular",
      "Spring Boot",
      "TypeScript",
      "MariaDB",
      "Docker",
      "CI/CD",
    ],
    github: "https://github.com/PierreTsoungui/recipe-app",
    image: recipeImg,
  },
  {
    title: "Secure Notes App",
    shortDescription:
      "Fullstack-Webanwendung zur sicheren Speicherung verschlüsselter Notizen.",
    fullDescription:
      "Fullstack-Webanwendung mit React und Node.js zur Verwaltung verschlüsselter Notizen. Der Fokus liegt auf Sicherheit, sauberer Softwarearchitektur und moderner Fullstack-Entwicklung. Das Projekt wurde im Hochschulkontext in einem 3-köpfigen Team mit klarer Aufgabenaufteilung umgesetzt und zeigt sowohl technische Umsetzung als auch effektive Teamarbeit.",
    tech: [
      "React",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "CI/CD",
    ],
    github: "https://github.com/Roussel9/secure-notes-app",
    image: secureNotesImg,
  },
  {
    title: "Compiler für Lox",
    shortDescription:
      "Compilerbau-Projekt mit Scanner, Parser und Interpreter.",
    fullDescription:
      "Eigenständige Implementierung eines vollständigen Compilers für die Sprache Lox. Enthält Scanner, Parser, AST-Verarbeitung, Interpreter sowie die Umsetzung zentraler Sprachkonzepte wie Funktionen, Kontrollstrukturen und Scope-Handling.",
    tech: ["Java", "JavaScript", "Compilerbau"],
    github: "#",
    image: loxCompilerImg,
  },
  {
    title: "Ninja Virtual Machine",
    shortDescription:
      "Virtuelle Maschine in C mit Garbage Collection.",
    fullDescription:
      "Eigenständig entwickelte virtuelle Maschine in C mit Stack-Mechanismus, Heap-Verwaltung und Garbage Collection. Fokus auf systemnahe Entwicklung und Speicherverwaltung.",
    tech: ["C", "Virtual Machine", "Garbage Collector", "Heap"],
    github: "#",
    image: njvmImg,
  },
  {
    title: "Simon Game Multiplayer",
    shortDescription:
      "Mehrspieler-Reaktionsspiel mit MQTT-Kommunikation.",
    fullDescription:
      "Mehrspieler-Reaktionsspiel mit webbasierten Controllern und Kommunikation über MQTT. Das Projekt wurde im Hochschulkontext in 2-köpfigem Team umgesetzt und zeigt Teamarbeit sowie Backend-Kommunikation.",
    tech: ["Java", "MQTT", "Docker", "MariaDB"],
    github: "https://github.com/PierreTsoungui/simons-game-multiplayer",
    image: simonImg,
  },
  {
    title: "Quiz Game Multiplayer",
    shortDescription:
      "Mehrspieler-Quizspiel mit MQTT-Kommunikation.",
    fullDescription:
      "Mehrspieler-Quizspiel mit webbasierten und hardwarebasierten Controllern sowie Kommunikation über MQTT. Das Projekt verbindet Backend-Kommunikation, Spiel-Logik und die Anbindung unterschiedlicher Eingabegeräte.",
    tech: ["Java", "MQTT", "Docker", "MariaDB", "C"],
    github: "https://github.com/PierreTsoungui/quiz-game",
    image: quizImg,
  },
];
function Projects() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="projects">
      <div className="projects-header">
        <div>
          <p className="projects-label">Portfolio</p>
          <h2>Meine Projekte</h2>
          <p className="projects-subtitle">
            Eine Auswahl aus Fullstack-, Web-, Compiler- und Systemprojekten.
          </p>
        </div>

       
      </div>

      <div className="projects-slider" ref={sliderRef}>
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <div className="project-overlay">
                <button
                  type="button"
                  className="project-view-button"
                  onClick={() => setSelectedProject(project)}
                >
                  Details ansehen →
                </button>
              </div>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.shortDescription}</p>

              <div className="project-tags">
                {project.tech.map((item) => (
                  <span key={item} className="project-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Modal schließen"
            >
              ×
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="project-modal-image"
            />

            <div className="project-modal-content">
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.fullDescription}</p>

              <div className="project-tags">
                {selectedProject.tech.map((item) => (
                  <span key={item} className="project-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-modal-links">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    GitHub
                  </a>
                )}

                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;