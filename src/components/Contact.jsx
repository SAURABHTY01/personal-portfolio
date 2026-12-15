import SectionShell from "./SectionShell";
import PageHeading from "./PageHeading";

const contactItems = [
  {
    label: "EMAIL",
    value: "personal.saurabhtyagi@hotmail.com",
    href: "mailto:personal.saurabhtyagi@hotmail.com",
    icon: "✉",
  },
  {
    label: "PHONE",
    value: "+91 96270 22223",
    href: "tel:+919627022223",
    icon: "↗",
  },
  {
    label: "PORTFOLIO",
    value: "saurabhtyagi.netlify.app",
    href: "https://saurabhtyagi.netlify.app",
    icon: "◎",
  },
  {
    label: "LOCATION",
    value: "Meerut, Uttar Pradesh",
    href: null,
    icon: "⌖",
  },
];

export default function Contact({ currentPage, transition }) {
  return (
    <SectionShell id="contact" className="contact-page" currentPage={currentPage} transition={transition}>
      <div className="contact-container">
        <PageHeading eyebrow="CONTACT" firstLine="Let's build" secondLine="something." />
        <p className="contact-lead">
          Have an idea, a project, or an opportunity in mind? Let's talk about
          how we can make it happen.
        </p>
        <div className="contact-grid">
          {contactItems.map((item) => (
            <article className="contact-card" key={item.label}>
              <div className="contact-card-top">
                <span className="contact-icon">{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("https://") ? "_blank" : undefined}
                  rel={item.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                >
                  {item.value}
                </a>
              ) : (
                <p>{item.value}</p>
              )}
              <span className="contact-card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
        <footer className="contact-footer">
          <span>SAURABH TYAGI</span>
          <span>DESIGNED & BUILT WITH REACT</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </SectionShell>
  );
}
