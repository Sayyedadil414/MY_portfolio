import "./HomePage.css";
import { useState, useEffect } from "react";
import contact from "../data/contact.json";

// use local image if provided; drop your JPEG at `images/MY Image.jpeg`
const PROFILE_IMG = "/images/MY Image.jpeg";

const highlights = [
  "Building digital solutions with logic and creativity",
  "Transforming ideas into meaningful technology",
  "Driven by innovation, powered by code",
  "Crafting smart solutions for real-world challenges",
  "Where development meets innovation"
];

export function HomePage() {
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [showPhotoModal, setShowPhotoModal] = useState(false);

  // Cycle highlights every 2.5s
  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightIndex((i) => (i + 1) % highlights.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const closePhotoModal = () => setShowPhotoModal(false);

  return (
    <div className="home">
      <header className="home__hero card card--hero">
        <div className="home__photoWrap">
          <img 
            className="home__photo home__photo--hoverable" 
            src={PROFILE_IMG} 
            alt="Profile" 
            width={220} 
            height={220}
            onClick={() => setShowPhotoModal(true)}
            style={{ cursor: "pointer" }}
          />
          <span className="home__ring" aria-hidden />
        </div>
        <div className="home__intro">
          <h1 className="home__title">{contact.name}</h1>
          <p className="home__subtitle muted">Building seamless digital experiences for the modern web.</p>
          <p className="home__tagline muted">Entry-level developer · Passionate learner · Building real projects</p>
          <p className="home__bio">
I am passionate about building meaningful digital experiences and exploring modern technologies through practical projects. I enjoy solving real-world problems by creating responsive and user-friendly applications with clean and efficient solutions. With a strong interest in continuous learning and innovation, I am always focused on improving my technical skills and turning ideas into impactful digital solutions.          </p>

          <div className="home__ctas">
            <a className="btn btn--primary btn--hoverable" href="/projects">View Projects</a>
            <a className="btn btn--ghost btn--hoverable" href="/resume">Download Resume</a>
          </div>

          <ul className="home__highlights home__highlights--animated muted">
            {highlights.map((item, idx) => (
              <li
                key={item}
                className={idx === highlightIndex ? "highlight-active" : ""}
                style={{ opacity: idx === highlightIndex ? 1 : 0.4, transition: "opacity 0.5s" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="home__section card">
        <h2>Professional Overview</h2>
        <div className="home__grid">
          <article className="tile tile--hoverable">
            <h3>Experience</h3>
            <p className="muted">Mern Stack Developer Intern</p>
            <p className="muted">WideSoftech Pvt Ltd</p>
            <p className="muted">January 2025–July 2025</p>
          </article>
          <article className="tile tile--hoverable">
            <h3>Education</h3>
            <p className="muted">MCA (Master of Computer Applications), JD College of Engineering And Management, Nagpur, 2023-2025</p>
            <p className="muted">BCA (Bachelor of Computer Applications), GH Raisoni Institute of Engineering And Technology, Nagpur, 2020-2023</p>
          </article>
          <article className="tile tile--hoverable tile--wide">
            <h3>Skills</h3>
            <p className="muted"> HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, REST APIs, Python, Responsive Design, Git, Machine Learning.</p>
          </article>
        </div>
      </section>

      {showPhotoModal && (
        <div className="photoModal" onClick={closePhotoModal}>
          <div className="photoModal__content" onClick={(e) => e.stopPropagation()}>
            <button className="photoModal__close" onClick={closePhotoModal} aria-label="Close">
              ✕
            </button>
            <img src={PROFILE_IMG} alt="Profile" className="photoModal__image" />
          </div>
        </div>
      )}
    </div>
  );
}
