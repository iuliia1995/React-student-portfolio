import TechnologyBadge from "./TechnologyBadge";

function Skills() {
  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "C#",
    ".NET",
    "Git"
  ];

  return (
    <section id="skills" className="skills">
      <h2>Навыки</h2>
      <div className="badges">
        {technologies.map((tech) => (
          <TechnologyBadge key={tech} name={tech} />
        ))}
      </div>
    </section>
  );
}

export default Skills;