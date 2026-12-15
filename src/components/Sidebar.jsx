const navItems = [
  { id: "home", icon: "⌂", label: "Home" },
  { id: "about", icon: "●", label: "About" },
  { id: "experience", icon: "▣", label: "Experience" },
  { id: "projects", icon: "◆", label: "Projects" },
  { id: "skills", icon: "ϟ", label: "Skills" },
  { id: "education", icon: "◇", label: "Education" },
  { id: "contact", icon: "✉", label: "Contact" },
];

export default function Sidebar({ currentPage, changePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <div className="profile-avatar" aria-hidden="true">ST</div>
        <div className="profile-info">
          <h2>Saurabh Tyagi</h2>
          <span>MERN Stack Developer</span>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Portfolio sections">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            className={`nav-item ${currentPage === item.id ? "active" : ""}`}
            aria-current={currentPage === item.id ? "page" : undefined}
            onClick={() => changePage(item.id)}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span className="nav-text">{item.label}</span>
            <span className="nav-indicator" aria-hidden="true" />
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot" />
        <span>Available for opportunities</span>
        <small>India · IST</small>
      </div>
    </aside>
  );
}
