import SectionShell from "./SectionShell";
import PageHeading from "./PageHeading";

const projects = [
  {
    number: "01",
    title: "TMart Grocery",
    category: "MOBILE · E-COMMERCE",
    description: "Cross-platform grocery application featuring OTP authentication, product discovery, categories, cart, orders and geolocation.",
    tech: ["React Native", "Node.js", "REST APIs"],
    mark: "T",
  },
  {
    number: "02",
    title: "FinMan",
    category: "MOBILE · FINANCE",
    description: "Finance management application covering client and account management, transactions and secure backend integration.",
    tech: ["React Native", "Node.js", "AWS Lambda"],
    mark: "F",
  },
  {
    number: "03",
    title: "Shopify Customization",
    category: "E-COMMERCE · PERSONALIZATION",
    description: "Apparel customization platform with real-time personalization, image generation and automated publishing to Shopify stores.",
    tech: ["React", "Node.js", "Fabric.js", "Shopify"],
    mark: "S",
  },
  {
    number: "04",
    title: "SaaS Nutrition Platform",
    category: "SAAS · REAL-TIME",
    description: "SaaS platform with real-time messaging and nutrition APIs for personalized nutritional insights and recommendations.",
    tech: ["React", "Node.js", "Socket.io", "REST APIs"],
    mark: "N",
  },
  {
    number: "05",
    title: "Multilingual SaaS",
    category: "SAAS · BILLING",
    description: "Multilingual applications with subscription billing, authentication, dashboards and optimized CRUD APIs.",
    tech: ["React.js", "Node.js", "Stripe", "i18next"],
    mark: "M",
  },
  {
    number: "06",
    title: "Digital Gold App",
    category: "MOBILE · FINTECH",
    description: "React Native mobile application featuring authentication, dashboard interfaces, validation and reusable components.",
    tech: ["React Native", "Authentication", "State Management"],
    mark: "G",
  },
];

export default function Projects({ currentPage, transition }) {
  return (
    <SectionShell id="projects" className="projects-page" currentPage={currentPage} transition={transition}>
      <div className="projects-container">
        <PageHeading eyebrow="PROJECTS" firstLine="Things I've" secondLine="built." />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-art project-art-${project.number}`}>
                <span className="project-number">{project.number}</span>
                <span className="project-mark">{project.mark}</span>
                <span className="project-art-orbit" />
                <span className="project-open" aria-hidden="true">↗</span>
              </div>
              <div className="project-card-body">
                <span className="project-category">{project.category}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
