import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";
import contact from "../data/contact.json";

// use local image if provided; drop your JPEG at `images/MY Image.jpeg`
const PROFILE_IMG = "/images/MY Image.jpeg";

const links = [
  { to: "/", end: true, label: "Home" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
  { to: "/certifications", label: "Certifications" },
  { to: "/projects", label: "Projects" },
];

export function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="sidebar__brand">
          <img className="sidebar__logo" src={PROFILE_IMG} alt="Profile" width={44} height={44} />
          <div>
            <div className="sidebar__name">{contact.name}</div>
            <div className="sidebar__role">{contact.role}</div>
          </div>
        </div>
        <nav className="sidebar__nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `sidebar__link${isActive ? " sidebar__link--active" : ""}`
              }
            >
              <span className="sidebar__linkGlow" aria-hidden />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <p className="sidebar__foot">© {new Date().getFullYear()}</p>
      </aside>
      <main className="main">
        <div className="main__inner">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
