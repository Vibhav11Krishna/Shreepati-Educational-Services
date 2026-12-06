import React, { useEffect, useRef, useState } from "react";
import {
  FaChalkboardTeacher,
  FaLightbulb,
  FaUniversity,
  FaGraduationCap,
  FaTools,
  FaPlane,
  FaMoneyCheckAlt,
  FaGlobe,
  FaCertificate,
  FaDatabase,
  FaExternalLinkAlt,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Services() {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [serviceFilter, setServiceFilter] = useState("all");
  const [portalFilter, setPortalFilter] = useState("all");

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
      { threshold: 0.08 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const revCls = (key) => `ses-ed-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const serviceList = [
    {
      indexNum: 1,
      category: "institutional",
      tag: "Institutional Growth",
      icon: <FaChalkboardTeacher size={24} />,
      title: "Collaboration Guidance",
      description:
        "Form strong partnerships with universities, industry, and networks to enhance academic growth.",
      color: "#FF6600",
      cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
      softBg: "rgba(255, 102, 0, 0.12)",
      link: "/collaboration",
    },
    {
      indexNum: 2,
      category: "institutional",
      tag: "Approvals & Recognition",
      icon: <FaLightbulb size={24} />,
      title: "Affiliation Guidance",
      description:
        "Complete support for obtaining affiliation from recognized boards and universities.",
      color: "#E09600",
      cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
      softBg: "rgba(224, 150, 0, 0.14)",
      link: "/affiliation",
    },
    {
      indexNum: 3,
      category: "institutional",
      tag: "Higher Education Setup",
      icon: <FaUniversity size={24} />,
      title: "New Institutions Setup",
      description:
        "Assist in establishing and getting recognition for new colleges or institutions.",
      color: "#D32F2F",
      cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
      softBg: "rgba(211, 47, 47, 0.12)",
      link: "/new-institutions",
    },
    {
      indexNum: 4,
      category: "institutional",
      tag: "School Advisory",
      icon: <FaGraduationCap size={24} />,
      title: "New Schools Setup",
      description:
        "Step-by-step guidance to establish schools with approvals and documentation.",
      color: "#FF6600",
      cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
      softBg: "rgba(255, 102, 0, 0.12)",
      link: "/new-schools",
    },
    {
      indexNum: 5,
      category: "advisory",
      tag: "Project Planning",
      icon: <FaTools size={24} />,
      title: "DPR & Consultancy",
      description:
        "Detailed project reports covering finance, academics, and infrastructure.",
      color: "#D32F2F",
      cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd9d9 100%)",
      softBg: "rgba(211, 47, 47, 0.12)",
      link: "/dpr-consultancy",
    },
    {
      indexNum: 6,
      category: "admissions",
      tag: "Global Pathways",
      icon: <FaPlane size={24} />,
      title: "Overseas Admissions & Visa",
      description:
        "Complete counseling and visa documentation for international studies.",
      color: "#E09600",
      cardBg: "linear-gradient(155deg, #fff9ec 0%, #ffebc2 100%)",
      softBg: "rgba(224, 150, 0, 0.14)",
      link: "/overseas-admissions",
    },
    {
      indexNum: 7,
      category: "advisory",
      tag: "Finance & Operations",
      icon: <FaMoneyCheckAlt size={24} />,
      title: "Educational Loans & HR",
      description:
        "Guidance for education loans and institutional HR management.",
      color: "#FF6600",
      cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe5cf 100%)",
      softBg: "rgba(255, 102, 0, 0.12)",
      link: "/education-loans",
    },
    {
      indexNum: 8,
      category: "admissions",
      tag: "India Admissions",
      icon: <FaGlobe size={24} />,
      title: "Domestic Admission Counseling",
      description:
        "Helping students choose the right colleges across India.",
      color: "#D32F2F",
      cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd7d7 100%)",
      softBg: "rgba(211, 47, 47, 0.12)",
      link: "/domestic-admissions",
    },
    {
      indexNum: 9,
      category: "advisory",
      tag: "Quality & Grading",
      icon: <FaCertificate size={24} />,
      title: "Accreditation Assistance",
      description:
        "Support for NAAC, NBA, and international accreditations.",
      color: "#E09600",
      cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
      softBg: "rgba(224, 150, 0, 0.14)",
      link: "/accreditation",
    },
    {
      indexNum: 10,
      category: "advisory",
      tag: "Digital Systems",
      icon: <FaDatabase size={24} />,
      title: "Data & Document Management",
      description:
        "Secure and efficient academic & administrative data solutions.",
      color: "#FF6600",
      cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
      softBg: "rgba(255, 102, 0, 0.12)",
      link: "/data-management",
    },
  ];

  const portalHubs = [
    {
      id: "institutional",
      title: "Institutional Hub",
      subtitle: "Bodies, approvals, school boards & higher-ed registries",
      color: "#D32F2F",
      hubBg: "linear-gradient(160deg, #fff3f3 0%, #ffe0e0 100%)",
      mainIcon: <FaUniversity size={26} />,
      links: [
        { name: "UGC Official", url: "https://www.ugc.gov.in/", icon: <FaUniversity /> },
        { name: "AICTE Portal", url: "https://www.aicte-india.org/", icon: <FaTools /> },
        { name: "CBSE SARAS", url: "https://saras.cbse.gov.in/", icon: <FaGraduationCap /> },
        { name: "AISHE Data", url: "https://dashboard.aishe.gov.in/", icon: <FaDatabase /> },
      ],
    },
    {
      id: "student",
      title: "Student Support",
      subtitle: "Scholarships, education financing & verified digital records",
      color: "#FF6600",
      hubBg: "linear-gradient(160deg, #fff6ed 0%, #ffe6cf 100%)",
      mainIcon: <FaGraduationCap size={26} />,
      links: [
        { name: "Bihar Credit Card", url: "https://www.7nishchay-yuvaupmission.bihar.gov.in/", icon: <FaMoneyCheckAlt /> },
        { name: "NSP Scholarship", url: "https://scholarships.gov.in/", icon: <FaCertificate /> },
        { name: "PM Vidyalaxmi", url: "https://pmvidyalaxmi.co.in/", icon: <FaMoneyCheckAlt /> },
        { name: "DigiLocker", url: "https://www.digilocker.gov.in/", icon: <FaDatabase /> },
      ],
    },
    {
      id: "regulatory",
      title: "Regulatory & Visa",
      subtitle: "Accreditation portals, teacher education & travel clearances",
      color: "#E09600",
      hubBg: "linear-gradient(160deg, #fff9ec 0%, #ffedc2 100%)",
      mainIcon: <FaGlobe size={26} />,
      links: [
        { name: "NAAC Portal", url: "http://naac.gov.in/", icon: <FaCertificate /> },
        { name: "MADAD (Overseas)", url: "https://portal2.madad.gov.in/", icon: <FaPlane /> },
        { name: "NCTE Portal", url: "https://ncte.gov.in/", icon: <FaChalkboardTeacher /> },
        { name: "Passport Seva", url: "https://www.passportindia.gov.in/", icon: <FaGlobe /> },
      ],
    },
  ];

  const filterTabs = [
    { key: "all", label: "All Services (10)" },
    { key: "institutional", label: "Setup & Affiliation" },
    { key: "admissions", label: "Admissions & Visa" },
    { key: "advisory", label: "DPR, Loans & Systems" },
  ];

  const filteredServices =
    serviceFilter === "all"
      ? serviceList
      : serviceList.filter((s) => s.category === serviceFilter);

  const filteredPortals =
    portalFilter === "all"
      ? portalHubs
      : portalHubs.filter((h) => h.id === portalFilter);

  return (
    <section id="services" ref={sectionRef} className="ses-ed-section">
      <div className="ses-ed-wrap">
        {/* Editorial Banner Header */}
        <header data-rev="top" className={`ses-ed-banner ${revCls("top")}`}>
          <div className="ses-ed-banner-left">
            <span className="ses-ed-eyebrow">What We Offer</span>
            <h2 className="ses-ed-heading">
              Our <span>Services</span>
            </h2>
            <p className="ses-ed-lead">
              Structured consulting across institutional creation, regulatory
              approvals, admissions counseling, and academic operations.
            </p>
          </div>

          <div className="ses-ed-stats-strip">
            <div className="ses-ed-stat-box">
              <strong>10</strong>
              <span>Core Services</span>
            </div>
            <div className="ses-ed-stat-box">
              <strong>12</strong>
              <span>Key Portals</span>
            </div>
          </div>
        </header>

        {/* Category Filter Bar */}
        <div className="ses-ed-filter-bar" role="tablist" aria-label="Filter services">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={serviceFilter === tab.key}
              className={serviceFilter === tab.key ? "is-selected" : ""}
              onClick={() => setServiceFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Horizontal Editorial Service Rows / Grid */}
        <div className="ses-ed-services-grid">
          {filteredServices.map((service, idx) => (
            <article
              key={service.title}
              data-rev={`s-${service.indexNum}`}
              style={{
                transitionDelay: `${(idx % 4) * 70}ms`,
                "--accent": service.color,
                "--card-bg": service.cardBg,
                "--soft-bg": service.softBg,
              }}
              className={`ses-ed-card ${revCls(`s-${service.indexNum}`)}`}
            >
              <span className="ses-ed-card-shine" aria-hidden="true" />

              <div className="ses-ed-card-head">
                <span className="ses-ed-num">
                  #{String(service.indexNum).padStart(2, "0")}
                </span>
                <span className="ses-ed-category-chip">{service.tag}</span>
              </div>

              <div className="ses-ed-card-body">
                <div className="ses-ed-icon-tile">{service.icon}</div>
                <div className="ses-ed-text-stack">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>

              <div className="ses-ed-card-footer">
                <Link to={service.link} className="ses-ed-link-btn">
                  <span>Read More</span>
                  <FaArrowRight className="ses-ed-arrow" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* --- IMPORTANT PORTALS SECTION --- */}
        <div className="ses-ed-portals-section">
          <div
            data-rev="p-head"
            className={`ses-ed-portals-header ${revCls("p-head")}`}
          >
            <div>
              <span className="ses-ed-eyebrow">Quick Reference Links</span>
              <h2 className="ses-ed-heading">
                Important <span>Portals</span>
              </h2>
            </div>

            <div className="ses-ed-mini-tabs" role="group" aria-label="Portal groups">
              <button
                type="button"
                className={portalFilter === "all" ? "is-selected" : ""}
                onClick={() => setPortalFilter("all")}
              >
                All
              </button>
              {portalHubs.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  className={portalFilter === hub.id ? "is-selected" : ""}
                  onClick={() => setPortalFilter(hub.id)}
                >
                  {hub.title}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`ses-ed-portals-grid ${
              filteredPortals.length === 1 ? "is-single" : ""
            }`}
          >
            {filteredPortals.map((hub, idx) => (
              <article
                key={hub.id}
                data-rev={`h-${hub.id}`}
                style={{
                  transitionDelay: `${idx * 90}ms`,
                  "--hub-color": hub.color,
                  "--hub-bg": hub.hubBg,
                }}
                className={`ses-ed-hub ${revCls(`h-${hub.id}`)}`}
              >
                <div className="ses-ed-hub-header">
                  <div className="ses-ed-hub-icon">{hub.mainIcon}</div>
                  <div>
                    <h3
                      style={{
                        color: hub.color === "#E09600" ? "#9b6b00" : hub.color,
                      }}
                    >
                      {hub.title}
                    </h3>
                    <p>{hub.subtitle}</p>
                  </div>
                </div>

                <div className="ses-ed-links-grid">
                  {hub.links.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ses-ed-portal-link"
                    >
                      <span className="ses-ed-p-icon">{item.icon}</span>
                      <span className="ses-ed-p-text">{item.name}</span>
                      <FaExternalLinkAlt size={11} className="ses-ed-p-ext" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ses-ed-section {
          padding: 108px 24px 92px;
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-ed-wrap {
          max-width: 1260px;
          margin: 0 auto;
        }

        /* Editorial Banner */
        .ses-ed-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-ed-banner-left {
          max-width: 720px;
        }

        .ses-ed-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-ed-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-ed-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-ed-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.7;
          color: #555;
        }

        .ses-ed-stats-strip {
          display: flex;
          gap: 14px;
        }

        .ses-ed-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.28s ease;
        }

        .ses-ed-stat-box:hover {
          transform: translateY(-3px);
        }

        .ses-ed-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-ed-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        /* Filter Tabs */
        .ses-ed-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 36px;
        }

        .ses-ed-filter-bar button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 9px 18px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ed-filter-bar button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-ed-filter-bar button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 18px rgba(211, 47, 47, 0.24);
        }

        /* Upgraded Tinted Service Boxes */
        .ses-ed-services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-ed-card {
          position: relative;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 20px;
          padding: 24px 26px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
          overflow: hidden;
          transition:
            transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.34s ease,
            border-color 0.3s ease;
        }

        .ses-ed-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-ed-card-shine {
          position: absolute;
          top: 0;
          left: -120%;
          width: 58%;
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
        }

        .ses-ed-card:hover .ses-ed-card-shine {
          left: 140%;
        }

        .ses-ed-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-ed-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-ed-category-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid var(--soft-bg, rgba(255, 102, 0, 0.18));
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-ed-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-ed-icon-tile {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.14);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ed-card:hover .ses-ed-icon-tile {
          transform: scale(1.08) rotate(-5deg);
        }

        .ses-ed-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.25rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ed-text-stack p {
          margin: 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-ed-card-footer {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed color-mix(in srgb, var(--accent, #FF6600) 26%, transparent);
        }

        .ses-ed-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(90deg, var(--accent, #FF6600), #D32F2F);
          padding: 8px 18px;
          border-radius: 999px;
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.14);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ses-ed-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-ed-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-ed-link-btn:hover .ses-ed-arrow {
          transform: translateX(4px);
        }

        /* Portals Section */
        .ses-ed-portals-section {
          margin-top: 96px;
        }

        .ses-ed-portals-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 36px;
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-ed-mini-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-ed-mini-tabs button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          padding: 7px 15px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .ses-ed-mini-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
        }

        .ses-ed-portals-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .ses-ed-portals-grid.is-single {
          grid-template-columns: minmax(320px, 520px);
          justify-content: center;
        }

        .ses-ed-hub {
          background: var(--hub-bg, linear-gradient(160deg, #fff3f3 0%, #ffe0e0 100%));
          border-radius: 20px;
          padding: 26px 24px;
          border: 1.5px solid color-mix(in srgb, var(--hub-color, #D32F2F) 32%, transparent);
          border-top: 4px solid var(--hub-color, #D32F2F);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          transition: transform 0.32s ease, box-shadow 0.32s ease;
        }

        .ses-ed-hub:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 36px rgba(65, 26, 5, 0.12);
        }

        .ses-ed-hub-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }

        .ses-ed-hub-icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--hub-color, #D32F2F), #FF6600);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.32s ease;
        }

        .ses-ed-hub:hover .ses-ed-hub-icon {
          transform: scale(1.06) rotate(-4deg);
        }

        .ses-ed-hub-header h3 {
          margin: 0 0 3px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
        }

        .ses-ed-hub-header p {
          margin: 0;
          font-size: 0.82rem;
          color: #555;
          line-height: 1.4;
        }

        .ses-ed-links-grid {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ses-ed-portal-link {
          display: flex;
          align-items: center;
          padding: 11px 14px;
          border-radius: 12px;
          background: rgba(255, 250, 244, 0.82);
          color: #2f2f2f;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          border: 1px solid color-mix(in srgb, var(--hub-color, #D32F2F) 24%, transparent);
          transition: all 0.25s ease;
        }

        .ses-ed-portal-link:hover {
          background: #fff2e6;
          color: var(--hub-color, #D32F2F);
          border-color: var(--hub-color, #D32F2F);
          transform: translateX(5px);
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.06);
        }

        .ses-ed-p-icon {
          margin-right: 11px;
          color: var(--hub-color, #D32F2F);
          display: flex;
          align-items: center;
        }

        .ses-ed-p-text {
          flex: 1;
        }

        .ses-ed-p-ext {
          opacity: 0.5;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .ses-ed-portal-link:hover .ses-ed-p-ext {
          opacity: 1;
          transform: translate(2px, -2px);
        }

        /* Scroll Reveal */
        .ses-ed-reveal {
          opacity: 0;
          transform: translateY(26px);
          transition:
            opacity 0.68s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ed-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .ses-ed-portals-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-ed-section {
            padding: 84px 16px 72px;
          }

          .ses-ed-services-grid,
          .ses-ed-portals-grid {
            grid-template-columns: 1fr;
          }

          .ses-ed-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
}

export default Services;