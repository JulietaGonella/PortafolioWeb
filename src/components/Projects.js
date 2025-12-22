function Projects() {
  const proyectos = [
    {
      nombre: 'Gestión de Eventos y Conferencias',
      descripcion: 'Sistema para la gestión integral de eventos, conferencias y participantes. Permite registrar, editar y administrar información de manera eficiente.',
      tecnologias: ['Node.js', 'MySQL'],
      github: ['https://github.com/JulietaGonella/auth_service.git'],
      demo: '', // 🔹 vacío = no mostrar botón
      dashboard: ''
    },
    {
      nombre: 'Gestión de Clima',
      descripcion: 'Aplicación web que muestra y administra información meteorológica de Shanghai, Río de Janeiro y Berlín. Incluye integración con APIs, manejo de datos y visualización dinámica.',
      tecnologias: ['Node.js', 'MongoDB', 'HTML', 'JavaScript', 'Power BI'],
      github: [
        'https://github.com/JulietaGonella/ms1-client-generator.git',
        'https://github.com/JulietaGonella/ms2-server.git',
        'https://github.com/JulietaGonella/ms3-webhook.git',
        'https://github.com/JulietaGonella/ms4-api.git'
      ],
      demo: '', // 👈 demo del sistema (cuando lo tengas)
      dashboard: 'https://app.powerbi.com/view?r=eyJrIjoiNGVkMDVlMzYtN2M0My00NDZkLTgxNGEtYjk2NjViYWM0N2Q3IiwidCI6ImFmZWNhMzc2LTNjOGUtNDM1MS1iODMzLTllYWY4YzI2ODMwMCIsImMiOjR9'
    },
    {
      nombre: 'SmartDrop – Sistema Inteligente de Delivery (Tesis)',
      descripcion: 'Proyecto de tesis enfocado en la optimización logística de pedidos multiorigen mediante inteligencia artificial. Incluye análisis, diseño de arquitectura, documentación técnica y visualización de métricas operativas.',
      tecnologias: ['IA', 'Optimización de Rutas', 'UX/UI', 'Looker Studio'],
      github: [],
      demo: '', // no hay app todavía
      dashboard: 'https://lookerstudio.google.com/s/g791joclGCY'
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Proyectos</h2>
      <div className="grid">
        {proyectos.map((p, i) => (
          <div key={i} className="card">
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <p><strong>Tecnologías:</strong> {p.tecnologias.join(', ')}</p>
            
            <div className="buttons">
              {/* 🔹 Demo del sistema */}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="btn">
                  Ver demo
                  </a>
                )}
                
                {/* 🔹 Tablero Power BI */}
                {p.dashboard && (
                  <a href={p.dashboard} target="_blank" rel="noreferrer" className="btn">
                    Ver tablero
                    </a>
                  )}
                  
                {/* 🔹 Repositorios */}
                {p.github && p.github.length > 0 && p.github.map((link, idx) => (
                  <a
                    key={idx}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    >
                      GitHub {p.github.length > 1 ? idx + 1 : ''}
                    </a>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
