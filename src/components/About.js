function About() {
  return (
    <section id="about" className="section">
      <h2>Sobre mí</h2>
      <div className="about-grid">
        <div>
          <p>
            Soy Analista en Sistemas de Computadoras: terminé la cursada en el
            Instituto Leibnitz, presenté mi tesis y estoy a la espera del
            título. Cuento con el título intermedio de Programadora Junior.
          </p>
          <p>
            Soy responsable, proactiva y disfruto trabajar en equipo. Busco
            seguir creciendo como desarrolladora y aplicar lo que sé en
            proyectos reales.
          </p>
          <p>
            El código de este portfolio está en{' '}
            <a href="https://github.com/JulietaGonella/PortafolioWeb" target="_blank" rel="noreferrer">GitHub</a>.
          </p>
        </div>
        <ul className="timeline">
          <li><strong>Analista en Sistemas</strong><span>Instituto Leibnitz · 2021 – presente</span></li>
          <li><strong>Programadora Junior (título intermedio)</strong><span>Instituto Leibnitz · 2021 – 2024</span></li>
          <li><strong>Programador FullStack – Front End</strong><span>Argentina Programa · 2023</span></li>
          <li><strong>Introducción a la Programación</strong><span>Argentina Programa · 2023</span></li>
        </ul>
      </div>
    </section>
  );
}
export default About;
