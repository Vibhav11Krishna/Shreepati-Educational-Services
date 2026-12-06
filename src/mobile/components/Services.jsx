import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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

const serviceList = [
  {
    icon: <FaChalkboardTeacher size={20} />,
    title: "Collaboration Guidance",
    tag: "Institutional Growth",
    group: "institutions",
    desc: "Form partnerships with universities, industry, and networks to support academic growth.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    link: "/collaboration",
  },
  {
    icon: <FaLightbulb size={20} />,
    title: "Affiliation Guidance",
    tag: "Regulatory Approval",
    group: "institutions",
    desc: "Complete support for obtaining affiliation from recognized boards and universities.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "/affiliation",
  },
  {
    icon: <FaUniversity size={20} />,
    title: "New Institutions Setup",
    tag: "Campus Establishment",
    group: "institutions",
    desc: "Assist in establishing and securing recognition for new colleges or institutions.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "/new-institutions",
  },
  {
    icon: <FaGraduationCap size={20} />,
    title: "New Schools Setup",
    tag: "K–12 Launch",
    group: "institutions",
    desc: "Step-by-step guidance to establish schools with approvals and documentation.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    link: "/new-schools",
  },
  {
    icon: <FaTools size={20} />,
    title: "DPR & Consultancy",
    tag: "Feasibility & Planning",
    group: "institutions",
    desc: "Detailed project reports covering financial, academic, and infrastructure planning.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "/dpr-consultancy",
  },
  {
    icon: <FaPlane size={20} />,
    title: "Overseas Admissions & Visa",
    tag: "Global Study",
    group: "students",
    desc: "Complete counseling, university shortlisting, and visa support for international education.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "/overseas-admissions",
  },
  {
    icon: <FaMoneyCheckAlt size={20} />,
    title: "Educational Loans & HR",
    tag: "Finance & Staffing",
    group: "students",
    desc: "Consultation for student education loans, staffing, and institutional HR systems.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    link: "/education-loans",
  },
  {
    icon: <FaGlobe size={20} />,
    title: "Domestic Counseling",
    tag: "India Admissions",
    group: "students",
    desc: "Guidance across India for selecting suitable courses, colleges, and career paths.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "/domestic-admissions",
  },
  {
    icon: <FaCertificate size={20} />,
    title: "Accreditation Assistance",
    tag: "Quality Standards",
    group: "quality",
    desc: "Support to prepare documentation and achieve national or international accreditations.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "/accreditation",
  },
  {
    icon: <FaDatabase size={20} />,
    title: "Data & Document Management",
    tag: "Digital Records",
    group: "quality",
    desc: "Custom solutions for digitizing, organizing, and managing institutional data and records.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    link: "/data-management",
  },
];

const govHubs = [
  {
    title: "Institutional Hub",
    tag: "Boards & Councils",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    mainIcon: <FaUniversity size={20} />,
    links: [
      { name: "UGC Official", url: "https://www.ugc.gov.in/", icon: <FaUniversity size={14} /> },
      { name: "AICTE Portal", url: "https://www.aicte-india.org/", icon: <FaTools size={14} /> },
      { name: "CBSE SARAS", url: "https://saras.cbse.gov.in/", icon: <FaGraduationCap size={14} /> },
      { name: "AISHE Data", url: "https://dashboard.aishe.gov.in/", icon: <FaDatabase size={14} /> },
    ],
  },
  {
    title: "Student Support",
    tag: "Loans & Scholarships",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    mainIcon: <FaGraduationCap size={20} />,
    links: [
      { name: "Bihar Credit Card", url: "https://www.7nishchay-yuvaupmission.bihar.gov.in/", icon: <FaMoneyCheckAlt size={14} /> },
      { name: "NSP Scholarship", url: "https://scholarships.gov.in/", icon: <FaCertificate size={14} /> },
      { name: "PM Vidyalaxmi", url: "https://pmvidyalaxmi.co.in/", icon: <FaMoneyCheckAlt size={14} /> },
      { name: "DigiLocker", url: "https://www.digilocker.gov.in/", icon: <FaDatabase size={14} /> },
    ],
  },
  {
    title: "Regulatory Hub",
    tag: "Quality & Overseas",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    mainIcon: <FaGlobe size={20} />,
    links: [
      { name: "NAAC Portal", url: "http://naac.gov.in/", icon: <FaCertificate size={14} /> },
      { name: "MADAD (Overseas)", url: "https://portal2.madad.gov.in/", icon: <FaPlane size={14} /> },
      { name: "NCTE Portal", url: "https://ncte.gov.in/", icon: <FaChalkboardTeacher size={14} /> },
      { name: "Passport Seva", url: "https://www.passportindia.gov.in/", icon: <FaGlobe size={14} /> },
    ],
  },
];

const filterTabs = [
  { key: "all", label: "All (10)" },
  { key: "institutions", label: "Institutions (5)" },
  { key: "students", label: "Students (3)" },
  { key: "quality", label: "Quality & Data (2)" },
];

const Services = () => {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [activeFilter, setActiveFilter] = useState("all");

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

  const revCls = (key) => `ses-msv-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const filteredServices =
    activeFilter === "all"
      ? serviceList
      : serviceList.filter((item) => item.group === activeFilter);

  return (
    <section id="services" ref={sectionRef} className="services-mobile">
      <div className="ses-msv-ambient ses-msv-ambient-one" aria-hidden="true" />
      <div className="ses-msv-ambient ses-msv-ambient-two" aria-hidden="true" />

      <div className="ses-msv-wrap">
        {/* Header */}
        <header data-rev="top" className={`ses-msv-banner ${revCls("top")}`}>
          <span className="ses-msv-eyebrow">Advisory &amp; Institutional Support</span>
          <h2 className="ses-msv-heading">
            Our <span>Services</span>
          </h2>
          <p className="ses-msv-lead">
            End-to-end guidance for institutions, schools, and students across
            approvals, admissions, accreditation, and digital records.
          </p>

          <div className="ses-msv-stats">
            <div className="ses-msv-stat">
              <strong>10</strong>
              <span>Core Services</span>
            </div>
            <div className="ses-msv-stat">
              <strong>03</strong>
              <span>Portal Hubs</span>
            </div>
            <div className="ses-msv-stat">
              <strong>12</strong>
              <span>Gov Portals</span>
            </div>
          </div>

          <div
            className="ses-msv-tabs"
            role="tablist"
            aria-label="Filter Shreepati Educational Services"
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

        {/* Service Cards */}
        <div className="ses-msv-list">
          {filteredServices.map((item, idx) => {
            const globalIndex = serviceList.findIndex(
              (s) => s.title === item.title
            );
            return (
              <article
                key={item.title}
                data-rev={`srv-${item.title}`}
                style={{
                  transitionDelay: `${(idx % 5) * 65}ms`,
                  "--accent": item.color,
                  "--card-bg": item.cardBg,
                }}
                className={`ses-msv-card ${revCls(`srv-${item.title}`)}`}
              >
                <span className="ses-msv-shine" aria-hidden="true" />

                <div className="ses-msv-card-head">
                  <span className="ses-msv-num">
                    #{String(globalIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="ses-msv-chip">{item.tag}</span>
                </div>

                <div className="ses-msv-card-body">
                  <div className="ses-msv-icon">{item.icon}</div>
                  <div className="ses-msv-copy">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>

                <div className="ses-msv-card-foot">
                  <Link to={item.link} className="ses-msv-btn">
                    <span>Explore Service</span>
                    <FaArrowRight size={11} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Important Portals Section */}
        <div className="ses-msv-portals-block">
          <div data-rev="hub-head" className={`ses-msv-sec-head ${revCls("hub-head")}`}>
            <span className="ses-msv-eyebrow">Official Quick Access</span>
            <h2 className="ses-msv-sub-heading">
              Important <span>Portals</span>
            </h2>
            <p className="ses-msv-sec-desc">
              Direct links to statutory councils, scholarship portals, and
              student verification platforms.
            </p>
          </div>

          <div className="ses-msv-list">
            {govHubs.map((hub, idx) => (
              <article
                key={hub.title}
                data-rev={`hub-${idx}`}
                style={{
                  transitionDelay: `${idx * 80}ms`,
                  "--accent": hub.color,
                  "--card-bg": hub.cardBg,
                }}
                className={`ses-msv-card ${revCls(`hub-${idx}`)}`}
              >
                <span className="ses-msv-shine" aria-hidden="true" />

                <div className="ses-msv-card-head">
                  <span className="ses-msv-num">0{idx + 1}</span>
                  <span className="ses-msv-chip">{hub.tag}</span>
                </div>

                <div className="ses-msv-hub-title-row">
                  <div className="ses-msv-icon ses-msv-icon-sm">{hub.mainIcon}</div>
                  <h3>{hub.title}</h3>
                </div>

                <div className="ses-msv-portal-links">
                  {hub.links.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ses-msv-portal-pill"
                    >
                      <span className="ses-msv-portal-ico">{link.icon}</span>
                      <span className="ses-msv-portal-name">{link.name}</span>
                      <FaExternalLinkAlt size={10} className="ses-msv-ext" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .services-mobile {
          position: relative;
          background: #fdf6f0;
          padding: 64px 16px 72px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-msv-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          z-index: 0;
        }

        .ses-msv-ambient-one {
          width: 220px;
          height: 220px;
          top: 30px;
          right: -60px;
          background: rgba(255, 102, 0, 0.12);
        }

        .ses-msv-ambient-two {
          width: 210px;
          height: 210px;
          bottom: 18%;
          left: -60px;
          background: rgba(211, 47, 47, 0.09);
        }

        .ses-msv-wrap {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 0 auto;
        }

        .ses-msv-banner {
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 22px;
          text-align: left;
        }

        .ses-msv-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-msv-heading,
        .ses-msv-sub-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1.75rem;
          color: #1c1c1c;
          line-height: 1.18;
        }

        .ses-msv-sub-heading {
          font-size: 1.55rem;
        }

        .ses-msv-heading span,
        .ses-msv-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-msv-lead,
        .ses-msv-sec-desc {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #4c4c4c;
        }

        .ses-msv-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 16px;
        }

        .ses-msv-stat {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.3);
          border-radius: 14px;
          padding: 10px 8px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(70, 28, 4, 0.06);
        }

        .ses-msv-stat strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.18rem;
          color: #FF6600;
          line-height: 1.15;
        }

        .ses-msv-stat span {
          font-size: 0.7rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-msv-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 16px;
        }

        .ses-msv-tabs button {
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

        .ses-msv-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 5px 14px rgba(211, 47, 47, 0.22);
        }

        .ses-msv-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ses-msv-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 18px;
          padding: 18px 18px 16px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .ses-msv-card:active {
          transform: scale(0.99);
        }

        .ses-msv-shine {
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
        }

        .ses-msv-card:hover .ses-msv-shine {
          left: 145%;
        }

        .ses-msv-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ses-msv-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-msv-chip {
          font-size: 0.7rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 3px 10px;
          border-radius: 999px;
        }

        .ses-msv-card-body {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .ses-msv-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.14);
        }

        .ses-msv-icon-sm {
          width: 40px;
          height: 40px;
          border-radius: 12px;
        }

        .ses-msv-copy h3,
        .ses-msv-hub-title-row h3 {
          margin: 0 0 5px;
          font-size: 1.06rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.3;
        }

        .ses-msv-hub-title-row h3 {
          margin: 0;
        }

        .ses-msv-copy p {
          margin: 0;
          font-size: 0.87rem;
          line-height: 1.55;
          color: #4c4c4c;
        }

        .ses-msv-card-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 10px;
          border-top: 1px dashed rgba(255, 102, 0, 0.24);
        }

        .ses-msv-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(90deg, var(--accent, #FF6600), #D32F2F);
          padding: 7px 15px;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.13);
        }

        .ses-msv-portals-block {
          margin-top: 52px;
        }

        .ses-msv-sec-head {
          padding-bottom: 14px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 18px;
          text-align: left;
        }

        .ses-msv-hub-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ses-msv-portal-links {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
          margin-top: 2px;
        }

        .ses-msv-portal-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 11px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.84);
          border: 1px solid color-mix(in srgb, var(--accent, #FF6600) 26%, transparent);
          color: #2f2f2f;
          text-decoration: none;
          font-size: 0.79rem;
          font-weight: 600;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .ses-msv-portal-pill:active {
          transform: scale(0.97);
          background: #fff;
        }

        .ses-msv-portal-ico {
          color: var(--accent, #FF6600);
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .ses-msv-portal-name {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ses-msv-ext {
          opacity: 0.45;
          flex-shrink: 0;
        }

        .ses-msv-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-msv-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 360px) {
          .ses-msv-portal-links {
            grid-template-columns: 1fr;
          }
        }

        @media (min-width: 769px) {
          .services-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;