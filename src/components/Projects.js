const proyectos = [
  {
    nombre: 'Gestión de Eventos y Conferencias',
    etiqueta: 'Backend',
    descripcion: 'Sistema para la gestión integral de eventos, conferencias y participantes. Permite registrar, editar y administrar la información de forma eficiente.',
    tecnologias: ['Node.js', 'MySQL'],
    links: [
      { label: 'Ver código', url: 'https://github.com/JulietaGonella/auth_service' },
    ],
  },
  {
    nombre: 'Gestión de Clima',
    etiqueta: 'Microservicios · Datos',
    descripcion: 'Aplicación web que muestra y administra información meteorológica de Shanghai, Río de Janeiro y Berlín. Está dividida en cuatro servicios e incluye integración con APIs, manejo de datos y visualización dinámica.',
    tecnologias: ['Node.js', 'MongoDB', 'HTML', 'JavaScript', 'Power BI'],
    links: [
      { label: 'Ver tablero', primary: true, url: 'https://app.powerbi.com/view?r=eyJrIjoiNGVkMDVlMzYtN2M0My00NDZkLTgxNGEtYjk2NjViYWM0N2Q3IiwidCI6ImFmZWNhMzc2LTNjOGUtNDM1MS1iODMzLTllYWY4YzI2ODMwMCIsImMiOjR9' },
      { label: 'Cliente generador', url: 'https://github.com/JulietaGonella/ms1-client-generator' },
      { label: 'Servidor', url: 'https://github.com/JulietaGonella/ms2-server' },
      { label: 'Webhook', url: 'https://github.com/JulietaGonella/ms3-webhook' },
      { label: 'API', url: 'https://github.com/JulietaGonella/ms4-api' },
    ],
  },
  {
    nombre: 'SmartDrop – Sistema inteligente de delivery',
    etiqueta: 'Tesis',
    descripcion: 'Proyecto de tesis enfocado en la optimización logística de pedidos multiorigen mediante inteligencia artificial. Incluye análisis, diseño de arquitectura, documentación técnica y visualización de métricas operativas.',
    tecnologias: ['IA', 'Optimización de rutas', 'UX/UI', 'Looker Studio'],
    links: [
      { label: 'Ver tablero', primary: true, url: 'https://lookerstudio.google.com/s/g791joclGCY' },
    ],
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Proyectos</h2>
      <p className="section-sub">Algunos de los sistemas que desarrollé durante mi formación.</p>
      <div className="grid">
        {proyectos.map((p) => (
          <article key={p.nombre} className="card">
            <span className="tag">{p.etiqueta}</span>
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <ul className="chips" aria-label="Tecnologías">
              {p.tecnologias.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="buttons">
              {p.links.map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noreferrer"
                   className={l.primary ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}>
                  {l.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;
