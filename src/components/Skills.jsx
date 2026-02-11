export default function Skills() {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Bootstrap", "Material UI", "Git", "GitHub"];

  return (
    <section id="skills" style={{ padding: "3rem 2rem" }}>
      <h2>Skills</h2>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: "10px", listStyle: "none", padding: 0 }}>
        {skills.map(skill => (
          <li key={skill} style={{ border: "1px solid #ccc", padding: "8px 12px", borderRadius: "8px" }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
