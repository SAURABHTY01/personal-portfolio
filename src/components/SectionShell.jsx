export default function SectionShell({
  id,
  className = "",
  currentPage,
  transition,
  children,
}) {
  const isActive = currentPage === id;

  return (
    <section
      id={id}
      aria-hidden={!isActive}
      className={`page ${className} ${isActive ? "active" : ""} ${
        isActive ? transition : ""
      }`}
    >
      {children}
    </section>
  );
}
