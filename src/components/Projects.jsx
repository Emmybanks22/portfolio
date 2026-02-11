const projects = [
  {
    name: "Plutospace",
    description: "A responsive platform built with React for managing user interactions and content.",
    tech: "React, MUI, CSS",
    live: "#",
    github: "#",
  },
  {
    name: "Mazaways Delivery Website",
    description: "A delivery service website with modern UI and responsive design.",
    tech: "React, Bootstrap, CSS",
    live: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "3rem 2rem" }}>
      <h2>Projects</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
        {projects.map(project => (
          <div key={project.name} style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "10px" }}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p><strong>Tech:</strong> {project.tech}</p>
            <a href={project.live} target="_blank">Live</a> |{" "}
            <a href={project.github} target="_blank">GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
}
