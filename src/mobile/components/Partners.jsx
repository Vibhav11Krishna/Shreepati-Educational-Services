import React, { useEffect, useRef, useState } from "react";
import {
  FaHandshake,
  FaCertificate,
  FaBuilding,
  FaExpandAlt,
  FaTimes,
  FaExternalLinkAlt,
} from "react-icons/fa";
import partner1 from "../../assets/partner1.jpg";
import partner2 from "../../assets/Vibrant.png";

const partners = [
  {
    key: "naac-mate",
    name: "NAAC Mate",
    category: "Accreditation & Quality",
    filterKey: "quality",
    summary:
      "Collaboration focused on institutional quality documentation, assessment readiness, and academic record alignment.",
    focusTag: "Quality & Documentation Support",
    image: partner1,
    fit: "cover",
    icon: <FaCertificate size={18} color="#fff" />,
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    key: "vibrant",
    name: "Vibrant Institutional Creatives India PVT. LTD",
    location: "Darbhanga, Bihar",
    category: "Institutional & Creative",
    filterKey: "institutional",
    summary:
      "Regional partner supporting institutional branding, outreach materials, and academic communication initiatives.",
    focusTag: "Institutional Outreach & Identity",
    image: partner2,
    fit: "contain",
    icon: <FaBuilding size={18} color="#fff" />,
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
];

const filterTabs = [
  { key: "all", label: "All (2)" },
  { key: "quality", label: "Quality" },
  { key: "institutional", label: "Institutional" },
];

const Partners = () => {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxPartner, setLightboxPartner] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-rev");
            if (key) {
              setVisibleMap((prev) => ({ ...prev, [key]: true }));
            }
          }
        });
      },
      { threshold: 0.06 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    if (!lightboxPartner) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxPartner(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxPartner]);

  const revCls = (key) => `ses-mprtn-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visiblePartners =
    activeFilter === "all"
      ? partners
      : partners.filter((item) => item.filterKey === activeFilter);

  const formatAlt = (partner) =>
    partner.location ? `${partner.name}, ${partner.location}` : partner.name;

  return (
    <section id="partners" ref={sectionRef} className="partners-mobile">
      <div className="ses-mprtn-ambient ses-mprtn-ambient-one" aria-hidden="true" />
      <div className="ses-mprtn-ambient ses-mprtn-ambient-two" aria-hidden="true" />

      <div className="ses-mprtn-wrap">
        <header data-rev="top" className={`ses-mprtn-banner ${revCls("top")}`}>
          <span className="ses-mprtn-eyebrow">Collaborations &amp; Ecosystem</span>
          <h2 className="ses-mprtn-heading">
            Our <span>Partners</span>
          </h2>
          <p className="ses-mprtn-lead">
            Organizations and regional collaborators supporting Shreepati
            Educational Services across quality guidance and outreach.
          </p>

          <div className="ses-mprtn-stats">
            <div className="ses-mprtn-stat">
              <strong>02</strong>
              <span>Partners</span>
            </div>
            <div className="ses-mprtn-stat">
              <strong>02</strong>
              <span>Tracks</span>
            </div>
            <div className="ses-mprtn-stat">
              <strong>Bihar+</strong>
              <span>Reach</span>
            </div>
          </div>

          <div
            className="ses-mprtn-tabs"
            role="tablist"
            aria-label="Filter partners by collaboration track"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.key}
                className={activeFilter === tab.key ? "is-selected" : ""}
                onClick={() => setActiveFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <div className="partners-list">
          {visiblePartners.map((partner, idx) => (
            <article
              key={partner.key}
              data-rev={`prt-${partner.key}`}
              style={{
                transitionDelay: `${idx * 75}ms`,
                "--accent": partner.color,
                "--card-bg": partner.cardBg,
              }}
              className={`ses-mprtn-card ${revCls(`prt-${partner.key}`)}`}
            >
              <span className="ses-mprtn-shine" aria-hidden="true" />

              <div className="ses-mprtn-card-head">
                <span className="ses-mprtn-num">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
                <span className="ses-mprtn-chip">{partner.category}</span>
              </div>

              <div
                className={`ses-mprtn-media ${
                  partner.fit === "contain" ? "is-contain" : "is-cover"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxPartner(partner)}
                  aria-label={`View full photo of ${formatAlt(partner)}`}
                  className="ses-mprtn-img-trigger"
                >
                  <img
                    src={partner.image}
                    alt={formatAlt(partner)}
                    className={`ses-mprtn-image ${
                      partner.fit === "contain" ? "is-contain" : "is-cover"
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxPartner(partner)}
                  className="ses-mprtn-view-btn"
                >
                  <FaExpandAlt size={11} />
                  <span>View Full Photo</span>
                </button>
              </div>

              <div className="ses-mprtn-title-row">
                <div className="ses-mprtn-icon">{partner.icon}</div>
                <div className="ses-mprtn-title-stack">
                  <h3>{partner.name}</h3>
                  {partner.location && (
                    <p className="ses-mprtn-location">{partner.location}</p>
                  )}
                </div>
              </div>

              <p className="ses-mprtn-desc">{partner.summary}</p>

              <div className="ses-mprtn-foot">
                <span className="ses-mprtn-focus">
                  <FaHandshake size={11} />
                  <span>{partner.focusTag}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxPartner && (
        <div
          className="ses-mprtn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Full photo preview for ${formatAlt(lightboxPartner)}`}
          onClick={() => setLightboxPartner(null)}
        >
          <div
            className="ses-mprtn-modal-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="ses-mprtn-modal-head">
              <div className="ses-mprtn-modal-meta">
                <span className="ses-mprtn-chip">{lightboxPartner.category}</span>
                <h3>{lightboxPartner.name}</h3>
                {lightboxPartner.location && (
                  <p>{lightboxPartner.location}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightboxPartner(null)}
                aria-label="Close full photo preview"
                className="ses-mprtn-modal-close"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <div className="ses-mprtn-modal-stage">
              <img
                src={lightboxPartner.image}
                alt={formatAlt(lightboxPartner)}
                className="ses-mprtn-modal-img"
              />
            </div>

            <div className="ses-mprtn-modal-foot">
              <a
                href={lightboxPartner.image}
                target="_blank"
                rel="noopener noreferrer"
                className="ses-mprtn-modal-raw"
              >
                <span>Original Image</span>
                <FaExternalLinkAlt size={11} />
              </a>
              <button
                type="button"
                onClick={() => setLightboxPartner(null)}
                className="ses-mprtn-modal-done"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .partners-mobile {
          position: relative;
          background: #fdf6f0;
          padding: 64px 16px 72px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-mprtn-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          z-index: 0;
        }

        .ses-mprtn-ambient-one {
          width: 220px;
          height: 220px;
          top: 30px;
          right: -60px;
          background: rgba(255, 102, 0, 0.12);
        }

        .ses-mprtn-ambient-two {
          width: 200px;
          height: 200px;
          bottom: 14%;
          left: -60px;
          background: rgba(211, 47, 47, 0.08);
        }

        .ses-mprtn-wrap {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 0 auto;
        }

        .ses-mprtn-banner {
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 22px;
          text-align: left;
        }

        .ses-mprtn-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-mprtn-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1.75rem;
          color: #1c1c1c;
          line-height: 1.18;
        }

        .ses-mprtn-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-mprtn-lead {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #4c4c4c;
        }

        .ses-mprtn-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 16px;
        }

        .ses-mprtn-stat {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.3);
          border-radius: 14px;
          padding: 10px 8px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(70, 28, 4, 0.06);
        }

        .ses-mprtn-stat strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.12rem;
          color: #FF6600;
          line-height: 1.15;
        }

        .ses-mprtn-stat span {
          font-size: 0.7rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-mprtn-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 16px;
        }

        .ses-mprtn-tabs button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.76rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .ses-mprtn-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 5px 14px rgba(211, 47, 47, 0.22);
        }

        .partners-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .ses-mprtn-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 18px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          padding: 18px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.08);
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .ses-mprtn-shine {
          position: absolute;
          top: 0;
          left: -120%;
          width: 55%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            transparent
          );
          transform: skewX(-20deg);
          transition: left 0.65s ease;
          pointer-events: none;
          z-index: 2;
        }

        .ses-mprtn-card:hover .ses-mprtn-shine {
          left: 145%;
        }

        .ses-mprtn-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ses-mprtn-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-mprtn-chip {
          font-size: 0.7rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 3px 10px;
          border-radius: 999px;
        }

        .ses-mprtn-media {
          position: relative;
          height: 205px;
          border-radius: 14px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-mprtn-media.is-contain {
          padding: 14px 14px 44px;
        }

        .ses-mprtn-img-trigger {
          width: 100%;
          height: 100%;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-mprtn-image {
          width: 100%;
          height: 100%;
          display: block;
        }

        .ses-mprtn-image.is-cover {
          object-fit: cover;
        }

        .ses-mprtn-image.is-contain {
          width: 82%;
          height: 82%;
          object-fit: contain;
        }

        .ses-mprtn-view-btn {
          position: absolute;
          right: 10px;
          bottom: 10px;
          z-index: 3;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-family: inherit;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 5px 14px rgba(28, 28, 28, 0.24);
        }

        .ses-mprtn-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ses-mprtn-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.14);
        }

        .ses-mprtn-title-stack {
          flex: 1;
          min-width: 0;
        }

        .ses-mprtn-title-stack h3 {
          margin: 0;
          font-size: 1.04rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.3;
        }

        .ses-mprtn-location {
          margin: 3px 0 0;
          font-size: 0.82rem;
          font-weight: 600;
          color: #9e2418;
        }

        .ses-mprtn-desc {
          margin: 0;
          font-size: 0.88rem;
          line-height: 1.6;
          color: #4c4c4c;
        }

        .ses-mprtn-foot {
          padding-top: 10px;
          border-top: 1px dashed rgba(255, 102, 0, 0.24);
          display: flex;
          align-items: center;
        }

        .ses-mprtn-focus {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.24);
          padding: 5px 11px;
          border-radius: 999px;
        }

        .ses-mprtn-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(20, 12, 8, 0.8);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 14px;
        }

        .ses-mprtn-modal-dialog {
          width: 100%;
          max-width: 520px;
          max-height: 90vh;
          background: #fdf6f0;
          border-radius: 20px;
          border: 1.5px solid rgba(255, 102, 0, 0.36);
          box-shadow: 0 24px 56px rgba(0, 0, 0, 0.42);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ses-mprtn-modal-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-mprtn-modal-meta h3 {
          margin: 6px 0 0;
          font-size: 1.02rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.3;
        }

        .ses-mprtn-modal-meta p {
          margin: 3px 0 0;
          font-size: 0.82rem;
          font-weight: 600;
          color: #9e2418;
        }

        .ses-mprtn-modal-close {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          background: #fff6ee;
          color: #1f1f1f;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ses-mprtn-modal-stage {
          background: #fff;
          border-radius: 14px;
          border: 1px solid rgba(255, 102, 0, 0.22);
          padding: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          max-height: 58vh;
          overflow: auto;
        }

        .ses-mprtn-modal-img {
          max-width: 100%;
          max-height: 52vh;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 8px;
          display: block;
        }

        .ses-mprtn-modal-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .ses-mprtn-modal-raw {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          font-size: 0.78rem;
          font-weight: 600;
          color: #9e2418;
          background: #fff6ee;
          border: 1px solid rgba(255, 102, 0, 0.32);
          padding: 7px 12px;
          border-radius: 999px;
        }

        .ses-mprtn-modal-done {
          border: none;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-family: inherit;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 7px 16px;
          border-radius: 999px;
          cursor: pointer;
        }

        .ses-mprtn-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-mprtn-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (min-width: 769px) {
          .partners-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Partners;