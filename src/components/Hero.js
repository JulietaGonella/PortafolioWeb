import profile from '../assets/profile.jpeg';

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <span className="badge"><span className="dot" /> Disponible full time</span>
        <h1>Hola, soy <span className="accent">Julieta Gonella</span></h1>
        <p className="role">Analista en Sistemas · Desarrolladora web junior</p>
        <p className="lead">
          Me gusta crear aplicaciones web que funcionen bien y aprender
          tecnologías nuevas. Trabajo con JavaScript, Node.js, React, MySQL y
          MongoDB, y busco mi primera oportunidad profesional en IT.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">Ver proyectos</a>
          <a href="/Julieta_Gonella_CV_IT.pdf" className="btn btn-ghost" target="_blank" rel="noreferrer">Descargar CV</a>
        </div>
      </div>
      <img className="hero-photo" src={profile} alt="Foto de Julieta Gonella" />
    </section>
  );
}
export default Hero;
