function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand">JG<span>.</span></a>
        <nav aria-label="Principal">
          <a href="#projects">Proyectos</a>
          <a href="#skills">Tecnologías</a>
          <a href="#about">Sobre mí</a>
          <a href="#contact">Contacto</a>
        </nav>
      </div>
    </header>
  );
}
export default Header;
