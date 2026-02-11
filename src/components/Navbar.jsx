export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", display: "flex", justifyContent: "space-between" }}>
      <h2>Emmanuel</h2>
      <div>
        <a href="#about" style={{ margin: "0 10px" }}>About</a>
        <a href="#skills" style={{ margin: "0 10px" }}>Skills</a>
        <a href="#projects" style={{ margin: "0 10px" }}>Projects</a>
        <a href="#contact" style={{ margin: "0 10px" }}>Contact</a>
      </div>
    </nav>
  );
}
