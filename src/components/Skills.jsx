import SectionShell from "./SectionShell";
import PageHeading from "./PageHeading";

const skillGroups = [
  { title: "Frontend", number: "01", skills: ["React.js", "React Native", "Next.js", "Redux Toolkit", "React Query", "HTML5", "CSS3", "Axios"] },
  { title: "Backend", number: "02", skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.io", "WebSockets", "Microservices", "Flask"] },
  { title: "Databases", number: "03", skills: ["MongoDB", "PostgreSQL", "MySQL", "SQL Server", "Redis"] },
  { title: "Languages", number: "04", skills: ["JavaScript", "TypeScript", "Python"] },
  { title: "Cloud & DevOps", number: "05", skills: ["AWS EC2", "AWS S3", "AWS Lambda", "Git", "GitHub"] },
  { title: "Libraries & Tools", number: "06", skills: ["Highcharts", "Fabric.js", "i18next", "Postman", "Agile", "Scrum", "MVC"] },
];

export default function Skills({ currentPage, transition }) {
  return (
    <SectionShell id="skills" className="skills-page" currentPage={currentPage} transition={transition}>
      <div className="skills-container">
        <PageHeading eyebrow="SKILLS" firstLine="My development" secondLine="toolbox." />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span>{group.number}</span><span className="skill-spark">✳</span></div>
              <h2>{group.title}</h2>
              <div className="skill-items">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="skills-footer"><span className="status-dot" /> Always learning, always building.</div>
      </div>
    </SectionShell>
  );
}
