const grupos = [
  { titulo: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { titulo: 'Backend', items: ['Node.js', 'Python', 'PHP'] },
  { titulo: 'Bases de datos', items: ['MySQL', 'SQL Server', 'MongoDB'] },
  { titulo: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vercel', 'Power BI', 'Looker Studio'] },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Tecnologías</h2>
      <p className="section-sub">Con lo que trabajo y lo que sigo aprendiendo.</p>
      <div className="skill-groups">
        {grupos.map((g) => (
          <div key={g.titulo} className="skill-group">
            <h3>{g.titulo}</h3>
            <ul className="chips">
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Skills;
