import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useState, useRef } from "react";

interface Certificate {
  number: string;
  title: string;
  issuer: string;
  category: string;
  year: string;
  images: string[];
  description: string;
  link: string;
}

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const sliderRef = useRef<HTMLDivElement>(null);
    const certificates: Certificate[] = [
    {
        number: "01",
        title: "EF SET English Certificate",
        issuer: "EF Education First",
        category: "English Proficiency",
        year: "2026",
        images: ["/CT1.jpg"],
        description:
        "An English proficiency certificate demonstrating English language skills through an internationally accessible assessment.",
        link: "",
    },
    {
        number: "02",
        title: "MikroTik Certified Network Associate",
        issuer: "MikroTik",
        category: "Networking",
        year: "2026",
        images: ["/Sertifikat Mikrotik-1.png"],
        description:
        "Professional certification covering fundamental networking concepts, MikroTik RouterOS configuration, IP addressing, routing, firewall, and network management.",
        link: "",
    },
    {
        number: "03",
        title: "Introduction to Cybersecurity",
        issuer: "Cisco Networking Academy",
        category: "Cybersecurity",
        year: "2026",
        images: ["/CT2.jpg"],
        description:
        "An introductory cybersecurity course covering basic security concepts, common cyber threats, vulnerabilities, and fundamental cybersecurity practices.",
        link: "",
    },
    ];

  const slide = (direction: number) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector(".certificate-card");

    if (!card) return;

    const gap = 24;
    const distance = card.getBoundingClientRect().width + gap;

    slider.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <section id="certificates" className="section certificates">
      <div className="section-label">03 — CERTIFICATIONS</div>

      <div className="section-heading certificate-heading">
        <div>
          <h2>
            <span>certificates</span>
          </h2>
        </div>

        <p>
          Professional certifications and achievements that reflect my
          knowledge, technical capabilities, and continuous learning in
          information technology.
        </p>
      </div>

      <div className="certificates-carousel">
        <button
          type="button"
          className="carousel-arrow carousel-prev"
          onClick={() => slide(-1)}
          aria-label="Previous certificate"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="certificates-grid" ref={sliderRef}>
          {certificates.map((certificate) => (
            <article
              className="certificate-card"
              key={certificate.number}
              role="button"
              tabIndex={0}
              aria-label={`View ${certificate.title}`}
              onClick={() => setSelectedCertificate(certificate)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedCertificate(certificate);
                }
              }}
            >
              <div className="certificate-preview">
                <img src={certificate.images[0]} alt={certificate.title} />

                <span className="certificate-index">{certificate.number}</span>

                <div className="certificate-open-hint">
                  Click to view certificate
                </div>
              </div>

              <div className="certificate-content">
                <p className="certificate-category">{certificate.category}</p>

                <h3>{certificate.title}</h3>

                <div className="certificate-meta">
                  <span>{certificate.issuer}</span>
                  <span>{certificate.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-next"
          onClick={() => slide(1)}
          aria-label="Next certificate"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="carousel-caption">
        <span>01 —03 CERTIFICATES</span>
        <span>Click a certificate to view details</span>
      </div>

      {selectedCertificate && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="modal-content certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCertificate.title} details`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate details"
            >
              <X size={20} />
            </button>

            <span className="modal-category">
              {selectedCertificate.category}
            </span>

            <h2>{selectedCertificate.title}</h2>

            <div className="certificate-modal-image">
              <img
                src={selectedCertificate.images[0]}
                alt={selectedCertificate.title}
              />
            </div>

            <div className="modal-body">
              <h4>Certificate Overview</h4>

              <p>{selectedCertificate.description}</p>

              <h4>Certificate Information</h4>

              <div className="certificate-details">
                <p>
                  <strong>Issued by:</strong> {selectedCertificate.issuer}
                </p>

                <p>
                  <strong>Year:</strong> {selectedCertificate.year}
                </p>
              </div>

              {selectedCertificate.link && (
                <a
                  href={selectedCertificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  View Credential <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;
