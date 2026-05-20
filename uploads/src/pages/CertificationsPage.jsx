import { useState } from "react";
import certifications from "../data/certifications.json";
import "./CertificationsPage.css";

export function CertificationsPage() {
  const [selectedCert, setSelectedCert] = useState(null);

  const closeModal = () => setSelectedCert(null);

  return (
    <div className="certPage">
      <header className="pageHead">
        <h1>Certifications</h1>
        {/* <p className="muted">A showcase of my professional certifications and credentials that validate my expertise and commitment to continuous learning in the tech industry.</p> */}
      </header>

      <ul className="certList">
        {certifications.map((c) => (
          <li
            key={c.id}
            className="certItem card"
            onClick={() => setSelectedCert(c)}
            style={{ cursor: "pointer" }}
          >
            <div className="certItem__imgWrap">
              <img src={c.image} alt={c.title} className="certItem__img" loading="lazy" />
            </div>
            <div className="certItem__body">
              <h2>{c.title}</h2>
              <p className="muted">{c.year}</p>
            </div>
          </li>
        ))}
      </ul>

      {selectedCert && (
        <div className="certModal" onClick={closeModal}>
          <div className="certModal__content" onClick={(e) => e.stopPropagation()}>
            <button className="certModal__close" onClick={closeModal} aria-label="Close">
              ✕
            </button>
            <img src={selectedCert.image} alt={selectedCert.title} className="certModal__image" />
            <div className="certModal__info">
              <h2>{selectedCert.title}</h2>
              <p className="muted">{selectedCert.year}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
