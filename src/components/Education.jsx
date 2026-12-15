import SectionShell from "./SectionShell";
import PageHeading from "./PageHeading";

const education = [
  { years: "2022", degree: "MBA — HR & IT", institution: "Subharti University, Meerut", number: "01" },
  { years: "Bachelor's degree", degree: "Bachelor of Arts", institution: "University of Delhi", number: "02" },
  { years: "School education", degree: "Higher Secondary & Secondary", institution: "Uttar Pradesh State Board", number: "03" },
];

export default function Education({ currentPage, transition }) {
  return (
    <SectionShell id="education" className="education-page" currentPage={currentPage} transition={transition}>
      <div className="education-container">
        <PageHeading eyebrow="EDUCATION" firstLine="Academic" secondLine="background." />
        <div className="education-list">
          {education.map((item) => (
            <article className="education-card" key={item.number}>
              <span className="running-border" />
              <span className="education-number">{item.number}</span>
              <div className="education-copy">
                <span className="education-year">{item.years}</span>
                <h2>{item.degree}</h2>
                <h3>{item.institution}</h3>
              </div>
              <span className="education-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
