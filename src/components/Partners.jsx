import React, { useEffect, useRef, useState } from "react";
import {
  FaHandshake,
  FaCertificate,
  FaBuilding,
  FaExpandAlt,
  FaTimes,
  FaExternalLinkAlt,
} from "react-icons/fa";
import partner1 from "../assets/partner1.jpg";
import partner2 from "../assets/Vibrant.png";

const partners = [
  {
    key: "naac-mate",
    name: "NAAC Mate",
    category: "Accreditation & Quality",
    filterKey: "quality",
    region: "Quality & Compliance Support",
    summary:
      "Collaboration focused on institutional quality documentation, assessment readiness, and academic record alignment.",
    focusTag: "Quality & Documentation Support",
    image: partner1,
    fit: "cover",
    icon: <FaCertificate size={22} />,
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    key: "vibrant",
    name: "Vibrant Institutional Creatives India PVT. LTD",
    location: "Darbhanga, Bihar",
    category: "Institutional & Creative",
    filterKey: "institutional",
    region: "Darbhanga, Bihar",
    summary:
      "Regional partner supporting institutional branding, outreach materials, and academic communication initiatives.",
    focusTag: "Institutional Outreach & Identity",
    image: partner2,
    fit: "contain",
    icon: <FaBuilding size={22} />,
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
];

const filterTabs = [
  { key: "all", label: "All Partners (2)" },
  { key: "quality", label: "Accreditation & Quality" },
  { key: "institutional", label: "Institutional & Creative" },
];

function Partners() {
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
      { threshold: 0.1 }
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

  const revCls = (key) => `ses-prt-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visiblePartners =
    activeFilter === "all"
      ? partners
      : partners.filter((item) => item.filterKey === activeFilter);

  const formatAlt = (partner) =>
    partner.location ? `${partner.name}, ${partner.location}` : partner.name;

  return (
    <section id="partners" ref={sectionRef} className="ses-prt-section">
      <div className="ses-prt-ambient ses-prt-ambient-one" aria-hidden="true" />
      <div className="ses-prt-ambient ses-prt-ambient-two" aria-hidden="true" />

      <div className="ses-prt-wrap">
        <header data-rev="top" className={`ses-prt-banner ${revCls("top")}`}>
          <div className="ses-prt-banner-left">
            <span className="ses-prt-eyebrow">Collaborations &amp; Ecosystem</span>
            <h2 className="ses-prt-heading">
              Our <span>Partners</span>
            </h2>
            <p className="ses-prt-lead">
              Organizations and regional collaborators working alongside
              Shreepati Educational Services across quality guidance, institutional
              support, and academic outreach.
            </p>
          </div>

          <div className="ses-prt-stats-strip">
            <div className="ses-prt-stat-box">
              <strong>02</strong>
              <span>Key Partners</span>
            </div>
            <div className="ses-prt-stat-box">
              <strong>02</strong>
              <span>Focus Tracks</span>
            </div>
            <div className="ses-prt-stat-box">
              <strong>Bihar+</strong>
              <span>Regional Reach</span>
            </div>
          </div>
        </header>

        <div className="ses-prt-toolbar">
          <span className="ses-prt-toolbar-label">Filter Collaborations</span>
          <div
            className="ses-prt-tabs"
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
        </div>

        <div
          className={`ses-prt-grid ${
            visiblePartners.length === 1 ? "is-single" : ""
          }`}
        >
          {visiblePartners.map((partner, idx) => (
            <article
              key={partner.key}
              data-rev={`prt-${partner.key}`}
              style={{
                transitionDelay: `${idx * 90}ms`,
                "--accent": partner.color,
                "--card-bg": partner.cardBg,
              }}
              className={`ses-prt-card ${revCls(`prt-${partner.key}`)}`}
            >
              <span className="ses-prt-card-shine" aria-hidden="true" />

              <div className="ses-prt-card-head">
                <span className="ses-prt-num">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
                <span className="ses-prt-chip">{partner.category}</span>
              </div>

              <div
                className={`ses-prt-media-box ${
                  partner.fit === "contain" ? "is-contain" : "is-cover"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxPartner(partner)}
                  aria-label={`View full photo of ${formatAlt(partner)}`}
                  className="ses-prt-img-trigger"
                >
                  <img
                    src={partner.image}
                    alt={formatAlt(partner)}
                    className={`ses-prt-image ${
                      partner.fit === "contain" ? "is-contain" : "is-cover"
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxPartner(partner)}
                  className="ses-prt-view-btn"
                >
                  <FaExpandAlt size={12} />
                  <span>View Full Photo</span>
                </button>
              </div>

              <div className="ses-prt-body">
                <div className="ses-prt-title-row">
                  <div className="ses-prt-icon-tile">{partner.icon}</div>
                  <div className="ses-prt-title-stack">
                    <h3>{partner.name}</h3>
                    {partner.location && (
                      <p className="ses-prt-location">{partner.location}</p>
                    )}
                  </div>
                </div>

                <p className="ses-prt-desc">{partner.summary}</p>

                <div className="ses-prt-foot">
                  <span className="ses-prt-focus-pill">
                    <FaHandshake size={12} />
                    <span>{partner.focusTag}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxPartner && (
        <div
          className="ses-prt-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Full photo preview for ${formatAlt(lightboxPartner)}`}
          onClick={() => setLightboxPartner(null)}
        >
          <div
            className="ses-prt-modal-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="ses-prt-modal-head">
              <div className="ses-prt-modal-meta">
                <span className="ses-prt-chip">{lightboxPartner.category}</span>
                <h3>{lightboxPartner.name}</h3>
                {lightboxPartner.location && (
                  <p>{lightboxPartner.location}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightboxPartner(null)}
                aria-label="Close full photo preview"
                className="ses-prt-modal-close"
              >
                <FaTimes size={16} />
              </button>
            </div>

            <div className="ses-prt-modal-stage">
              <img
                src={lightboxPartner.image}
                alt={formatAlt(lightboxPartner)}
                className="ses-prt-modal-img"
              />
            </div>

            <div className="ses-prt-modal-foot">
              <a
                href={lightboxPartner.image}
                target="_blank"
                rel="noopener noreferrer"
                className="ses-prt-modal-raw"
              >
                <span>Open Original Image</span>
                <FaExternalLinkAlt size={12} />
              </a>
              <button
                type="button"
                onClick={() => setLightboxPartner(null)}
                className="ses-prt-modal-done"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .ses-prt-section {
          position: relative;
          background: #fdf6f0;
          padding: 104px 24px 92px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-prt-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesPrtFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-prt-ambient-one {
          width: 340px;
          height: 340px;
          top: 50px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-prt-ambient-two {
          width: 300px;
          height: 300px;
          bottom: 10%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesPrtFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        .ses-prt-wrap {
          position: relative;
          z-index: 1;
          max-width: 1180px;
          margin: 0 auto;
        }

        .ses-prt-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 26px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 24px;
        }

        .ses-prt-banner-left {
          max-width: 720px;
        }

        .ses-prt-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-prt-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.8rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-prt-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-prt-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-prt-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-prt-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-prt-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-prt-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.4rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-prt-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-prt-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 32px;
          padding: 14px 18px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.68);
          border: 1px solid rgba(255, 102, 0, 0.22);
        }

        .ses-prt-toolbar-label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.1px;
          color: #9e2418;
        }

        .ses-prt-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-prt-tabs button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-prt-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-prt-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-prt-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        .ses-prt-grid.is-single {
          grid-template-columns: minmax(320px, 540px);
          justify-content: center;
        }

        .ses-prt-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 22px;
          padding: 24px 26px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          gap: 18px;
          transition:
            transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.36s ease,
            border-color 0.3s ease;
        }

        .ses-prt-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-prt-card-shine {
          position: absolute;
          top: 0;
          left: -120%;
          width: 58%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 255, 255, 0.48),
            transparent
          );
          transform: skewX(-20deg);
          transition: left 0.7s ease;
          pointer-events: none;
          z-index: 2;
        }

        .ses-prt-card:hover .ses-prt-card-shine {
          left: 145%;
        }

        .ses-prt-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-prt-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-prt-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 4px 12px;
          border-radius: 999px;
        }

        .ses-prt-media-box {
          position: relative;
          height: 250px;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-prt-media-box.is-contain {
          padding: 18px 18px 46px;
        }

        .ses-prt-img-trigger {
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

        .ses-prt-img-trigger:focus-visible {
          outline: 2px solid var(--accent, #FF6600);
          outline-offset: -2px;
        }

        .ses-prt-image {
          width: 100%;
          height: 100%;
          display: block;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-prt-image.is-cover {
          object-fit: cover;
        }

        .ses-prt-image.is-contain {
          width: 82%;
          height: 82%;
          object-fit: contain;
        }

        .ses-prt-media-box:hover .ses-prt-image.is-cover {
          transform: scale(1.04);
        }

        .ses-prt-media-box:hover .ses-prt-image.is-contain {
          transform: scale(1.05);
        }

        .ses-prt-view-btn {
          position: absolute;
          right: 12px;
          bottom: 12px;
          z-index: 3;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-family: inherit;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 7px 13px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(28, 28, 28, 0.24);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .ses-prt-view-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(211, 47, 47, 0.34);
        }

        .ses-prt-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 12px;
        }

        .ses-prt-title-row {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .ses-prt-icon-tile {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.14);
          transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-prt-card:hover .ses-prt-icon-tile {
          transform: scale(1.08) rotate(-6deg);
        }

        .ses-prt-title-stack {
          flex: 1;
          min-width: 0;
        }

        .ses-prt-title-stack h3 {
          margin: 0;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.32;
        }

        .ses-prt-location {
          margin: 4px 0 0;
          font-size: 0.88rem;
          font-weight: 600;
          color: #9e2418;
        }

        .ses-prt-desc {
          margin: 0;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-prt-foot {
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ses-prt-focus-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.24);
          padding: 6px 12px;
          border-radius: 999px;
        }

        .ses-prt-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(20, 12, 8, 0.78);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ses-prt-modal-dialog {
          width: 100%;
          max-width: 820px;
          max-height: 92vh;
          background: #fdf6f0;
          border-radius: 22px;
          border: 1.5px solid rgba(255, 102, 0, 0.36);
          box-shadow: 0 28px 64px rgba(0, 0, 0, 0.42);
          padding: 20px 22px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ses-prt-modal-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
        }

        .ses-prt-modal-meta h3 {
          margin: 8px 0 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.3;
        }

        .ses-prt-modal-meta p {
          margin: 4px 0 0;
          font-size: 0.88rem;
          font-weight: 600;
          color: #9e2418;
        }

        .ses-prt-modal-close {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          background: #fff6ee;
          color: #1f1f1f;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .ses-prt-modal-close:hover {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          transform: scale(1.05);
        }

        .ses-prt-modal-stage {
          background: #fff;
          border-radius: 16px;
          border: 1px solid rgba(255, 102, 0, 0.22);
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 240px;
          max-height: 62vh;
          overflow: auto;
        }

        .ses-prt-modal-img {
          max-width: 100%;
          max-height: 56vh;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 10px;
          display: block;
        }

        .ses-prt-modal-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .ses-prt-modal-raw {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          font-size: 0.84rem;
          font-weight: 600;
          color: #9e2418;
          background: #fff6ee;
          border: 1px solid rgba(255, 102, 0, 0.32);
          padding: 8px 14px;
          border-radius: 999px;
        }

        .ses-prt-modal-done {
          border: none;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          padding: 8px 18px;
          border-radius: 999px;
          cursor: pointer;
        }

        .ses-prt-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-prt-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 820px) {
          .ses-prt-section {
            padding: 84px 16px 72px;
          }

          .ses-prt-grid {
            grid-template-columns: 1fr;
          }

          .ses-prt-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
}

export default Partners;