const projects = [
  {
    title: "Agenda de visitas VidaNueva",
    href: "https://github.com/LucasSlnsC/agenda-visitas-vidanueva"
  },
  {
    title: "CRM y Mercado Publico",
    href: null
  },
  {
    title: "Caleta Sur Web",
    href: "https://github.com/LucasSlnsC/CaletaSurWeb"
  }
];

const experience = [
  "Desarrollador Full Stack - PRF y Asociados",
  "Desarrollador Full Stack - Inmobiliaria VidaNueva",
  "Full Stack Developer - FRACTO",
  "Desarrollador Web - Caleta Sur"
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Java",
  "Spring Boot",
  "Python",
  "PostgreSQL",
  "Supabase",
  "Docker",
  "Codex",
  "Claude Code"
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="Navegacion principal">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          LS
        </a>
        <nav>
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio</p>
          <h1>Lucas Salinas Cancino</h1>
          <h2>Desarrollador Full Stack</h2>
          <div className="code-signature" aria-label="Firma tecnica">
            <span>{">"}</span>
            <strong>LucasSlnsC</strong>
            <span className="cursor" aria-hidden="true" />
          </div>
          <div className="terminal-rotator" aria-label="Estado profesional">
            <span>npm run portfolio</span>
            <span>status: disponible</span>
            <span>focus: full stack</span>
          </div>
          <div className="hero-actions" aria-label="Acciones principales">
            <a href="#proyectos">Proyectos</a>
            <a href="/cv-lucas-salinas-cancino.pdf">CV</a>
            <a href="https://github.com/LucasSlnsC">GitHub</a>
            <a href="https://www.linkedin.com/in/lucas-salinas-cancino">LinkedIn</a>
          </div>
        </div>

        <aside className="profile-panel" aria-label="Datos de contacto">
          <img
            className="avatar"
            src="https://avatars.githubusercontent.com/u/240547875?v=4"
            alt="Avatar de GitHub de Lucas Salinas"
          />
          <div className="contact-list">
            <span>Ñuñoa, Chile</span>
            <span>lucassalinas.cancino@gmail.com</span>
            <a href="tel:+56949820738">+56 9 4982 0738</a>
          </div>
        </aside>
      </section>

      <section className="section" id="proyectos">
        <div className="section-heading">
          <h2>Proyectos</h2>
        </div>
        <div className="row-list">
          {projects.map((project) => (
            <article className="text-row" key={project.title}>
              <h3>{project.title}</h3>
              {project.href ? (
                <a href={project.href} aria-label={`Abrir ${project.title}`}>
                  Ver <span aria-hidden="true">-&gt;</span>
                </a>
              ) : (
                <span className="muted-link">Privado</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="split-section" id="experiencia">
        <div className="section-heading">
          <h2>Experiencia</h2>
        </div>
        <div className="row-list">
          {experience.map((item) => (
            <article className="text-row" key={item}>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading compact">
          <h2>Stack</h2>
        </div>
        <div className="skill-cloud" aria-label="Competencias tecnicas">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="contact" id="contacto">
        <div>
          <h2>Contacto</h2>
        </div>
        <div className="contact-actions">
          <span>lucassalinas.cancino@gmail.com</span>
          <a href="tel:+56949820738">+56 9 4982 0738</a>
          <a href="https://github.com/LucasSlnsC">GitHub <span aria-hidden="true">-&gt;</span></a>
          <a href="https://www.linkedin.com/in/lucas-salinas-cancino">LinkedIn <span aria-hidden="true">-&gt;</span></a>
        </div>
      </section>
    </main>
  );
}
