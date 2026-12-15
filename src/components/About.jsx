import SectionShell from "./SectionShell";

const capabilityCards = [
  {
    number: "01",
    title: "Frontend",
    description: "Building responsive interfaces and reusable component systems using React.js and React Native.",
    technologies: ["React.js", "React Native", "Next.js", "Redux Toolkit", "React Query"],
  },
  {
    number: "02",
    title: "Backend",
    description: "Designing REST APIs, authentication systems and backend services using Node.js, Express.js and Flask.",
    technologies: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.io"],
  },
  {
    number: "03",
    title: "Data & Cloud",
    description: "Working with relational and NoSQL databases together with AWS services for scalable applications.",
    technologies: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "AWS"],
  },
];

export default function About({ currentPage, transition }) {
  return (
    <SectionShell id="about" className="about-page" currentPage={currentPage} transition={transition}>
      <div className="about-container">
        <div className="about-intro">
          <span className="section-label">ABOUT ME</span>
          <h1>Building digital <span>experiences.</span></h1>
          <p className="about-lead">
            Full Stack Developer with 4+ years of experience building scalable,
            production-ready web and mobile applications.
          </p>
          <p>
            My experience covers the complete application lifecycle — from
            building responsive React interfaces to designing backend APIs,
            database structures, authentication systems and cloud integrations.
          </p>
          <p>
            I enjoy solving complex problems, designing reusable components and
            turning business requirements into maintainable software.
          </p>
          <div className="about-stats">
            <div className="stat"><strong>4+</strong><span>Years Experience</span></div>
            <div className="stat"><strong>MERN</strong><span>Core Stack</span></div>
            <div className="stat"><strong>Web</strong><span>& Mobile</span></div>
          </div>
        </div>
        <div className="about-stack">
          {capabilityCards.map((card) => (
            <article className="about-card" key={card.number}>
              <span className="card-number">{card.number}</span>
              <div className="about-card-content">
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <div className="tech-list">
                  {card.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
