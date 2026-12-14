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
    nombre: 'SmartDrop – Plataforma de delivery multiorigen',
    etiqueta: 'Tesis · Full stack',
    descripcion: 'Plataforma web que permite comprar en varios comercios desde un mismo lugar y recibir todo en una sola entrega, con un único repartidor. Nació como proyecto de tesis para resolver un problema de la última milla: al comprar en distintos locales lo habitual es hacer pedidos separados, con varias entregas y recorridos poco coordinados. Desarrollé el sistema (frontend, backend y base de datos) y su documentación de arquitectura.',
    puntos: [
      'Pedido multiorigen: productos de distintos locales en una sola compra.',
      'Asignación de un repartidor y recolección coordinada en varios locales.',
      'Paneles diferenciados para cliente, local, repartidor y administrador.',
      'Seguimiento de estados del pedido y del recorrido en el mapa.',
      'Diseñado para optimizar rutas de recolección y entrega mediante IA.',
    ],
    tecnologias: ['React', 'Node.js', 'Express', 'MySQL', 'Optimización de rutas'],
    links: [
      { label: 'Ver código', primary: true, url: 'https://github.com/JulietaGonella/Practica-Profecionalizante-2' }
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
            {p.puntos && (
              <ul className="points">
                {p.puntos.map((x) => <li key={x}>{x}</li>)}
              </ul>
            )}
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