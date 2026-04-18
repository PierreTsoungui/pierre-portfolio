const skills: string[] = [
  "Java",
  "Spring Boot",
  "Angular",
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "PostgreSQL",
  "MariaDB",
  "Git",
  "Docker",
  "Linux",
  "HTML",
  "CSS",
  "Bootstrap",
];

// doppelt, damit die Animation sauber endlos läuft
const loopingSkills = [...skills, ...skills];

function SkillsBar() {
  return (
    <section className="skills-bar">
      <div className="skills-track">
        {loopingSkills.map((skill, index) => (
          <span key={`${skill}-${index}`} className="skill-item">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default SkillsBar;