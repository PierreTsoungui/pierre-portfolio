function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">Pierre Junior</div>

      <nav className="nav-links">
        <a href="#home">Start</a>
        <a href="#about">Über mich</a>
        <a href="#projects">Projekte</a>
        <a href="#experience">Werdegang</a>
         <a href="#certificates">Zertifikate</a>
        <a href="#contact">Kontakt</a>
      </nav>
    </header>
  );
}

export default Navbar;