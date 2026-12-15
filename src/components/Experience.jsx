import SectionShell from "./SectionShell";
import PageHeading from "./PageHeading";

const experience = [
  {
    date: "Mar 2025 — Present",
    role: "Freelance Full Stack Developer",
    company: "MERN Stack · React Native",
    paragraphs: [
      "Building web and mobile applications for real-world business requirements across e-commerce, finance and digital products.",
      "Worked on grocery, finance and digital-gold applications using React Native, Node.js, REST APIs and AWS services.",
    ],
    tech: ["React Native", "React", "Node.js", "REST APIs", "AWS Lambda"],
  },
  {
    date: "Apr 2024 — Feb 2025",
    role: "Full Stack Developer",
    company: "Quantum System · Mohali",
    paragraphs: [
      "Developed multilingual web applications and backend systems using React.js, Node.js and Express.js.",
      "Built subscription and billing functionality with Stripe, implemented JWT authentication, created Highcharts dashboards and optimized CRUD APIs.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "Stripe", "JWT", "Highcharts", "i18next"],
  },
  {
    date: "May 2023 — Mar 2024",
    role: "Full Stack Developer",
    company: "Expinator Web Technologies Pvt Ltd · Mohali",
    paragraphs: [
      "Built scalable React.js administration dashboards and REST APIs using Express.js and MongoDB.",
      "Worked on geolocation-based search, Shopify integrations, apparel customization using Fabric.js and real-time communication using Socket.io.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Fabric.js", "Shopify", "Socket.io"],
  },
  {
    date: "Feb 2023 — May 2023",
    role: "Software Developer",
    company: "Dipole Tech Innovations OPC Pvt Ltd",
    paragraphs: [
      "Developed automated cron jobs for reminder and notification emails and contributed to an Electron-based desktop application.",
      "Implemented an auto-update mechanism for seamless desktop application updates.",
    ],
    tech: ["Node.js", "Cron Jobs", "Email Automation", "Electron"],
  },
  {
    date: "May 2021 — Nov 2022",
    role: "Software Developer",
    company: "CETPA Infotech Pvt Ltd",
    paragraphs: [
      "Started my software development career working across frontend and backend development for web applications.",
      "Developed reusable React components, REST APIs and MongoDB schemas while working across frontend and backend integration.",
    ],
    tech: ["React", "JavaScript", "REST APIs", "MongoDB"],
  },
  {
    date: "2016 — 2021",
    role: "HR & Payroll Executive",
    company: "Commando Guards",
    paragraphs: [
      "Earlier professional experience in HR and payroll operations before transitioning into software development.",
    ],
    tech: [],
  },
];

export default function Experience({ currentPage, transition }) {
  return (
    <SectionShell id="experience" className="experience-page" currentPage={currentPage} transition={transition}>
      <div className="experience-container">
        <PageHeading eyebrow="EXPERIENCE" firstLine="My professional" secondLine="journey." />
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item" key={`${item.role}-${item.date}`}>
              <div className="experience-date"><span className="timeline-dot" />{item.date}</div>
              <div className="experience-content">
                <span className="experience-index">0{index + 1}</span>
                <h2>{item.role}</h2>
                <span className="experience-company">{item.company}</span>
                {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {item.tech.length > 0 && (
                  <div className="tech-list">
                    {item.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
