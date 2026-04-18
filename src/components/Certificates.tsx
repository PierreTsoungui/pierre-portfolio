import { useState } from "react";
import bootstrapImg from "../assets/bootstrap.jpg";
import jsImg from "../assets/javaScript.jpg";
import dockerImg from "../assets/docker.jpg";
import springImg from "../assets/springboot.png";

type Certificate = {
  image: string;
  category: string;
  title: string;
};

function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const certificates: Certificate[] = [
    {
      image: bootstrapImg,
      category: "Frontend",
      title: "Bootstrap",
    },
    {
      image: jsImg,
      category: "Frontend",
      title: "JavaScript",
    },
    {
      image: dockerImg,
      category: "DevOps",
      title: "Docker",
    },
    {
      image: springImg,
      category: "Backend",
      title: "Spring Boot",
    },
  ];

  return (
    <section id="certificate" className="certificates">
      <div className="cert-header">
        <h2>Zertifikate</h2>
        <p>Einige meiner erworbenen Zertifikate</p>
      </div>

      <div className="cert-grid">
        {certificates.map((cert) => (
          <button
            type="button"
            className="cert-card"
            key={cert.title}
            onClick={() => setSelectedCert(cert)}
          >
            <div className="cert-image-wrapper">
              <img src={cert.image} alt={cert.title} />
              <div className="cert-overlay">
              <div className="cert-eye">👁️</div>
              </div>
            </div>

            <p className="cert-category">{cert.category}</p>
            <h3 className="cert-title">{cert.title}</h3>
          </button>
        ))}
      </div>

      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="cert-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setSelectedCert(null)}
              aria-label="Zertifikat schließen"
            >
              ×
            </button>

            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="cert-modal-image"
            />

            <div className="cert-modal-content">
              <h3>{selectedCert.title}</h3>
              <p>{selectedCert.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;