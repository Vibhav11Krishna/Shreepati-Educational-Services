import React, { useEffect, useRef, useState } from "react";
import {
  FaUserGraduate,
  FaUserFriends,
  FaUserTie,
  FaArrowRight,
  FaCalendarAlt,
} from "react-icons/fa";
import menImage from "../../assets/men.jpg";
import womenImage from "../../assets/women.jpg";

const timeline = [
  {
    year: "2022",
    month: "July",
    tag: "Milestone 01 · NEET",
    name: "Aarav Sharma",
    role: "NEET Aspirant",
    quote:
      "Shreepati helped me stay focused and confident throughout my preparation. The mentorship was truly life-changing.",
    image: menImage,
    icon: <FaUserGraduate size={18} color="#fff" />,
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    linkLabel: "Case Study (Soon)",
  },
  {
    year: "2023",
    month: "March",
    tag: "Milestone 02 · Parent Story",
    name: "Isha Verma",
    role: "Parent",
    quote:
      "The guidance and care my daughter received were exceptional. Shreepati is more than an institute — it's a family.",
    image: womenImage,
    icon: <FaUserFriends size={18} color="#fff" />,
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    linkLabel: "Story Preview (Soon)",
  },
  {
    year: "2024",
    month: "November",
    tag: "Milestone 03 · JEE",
    name: "Rohan Mehta",
    role: "JEE Student",
    quote:
      "The personalized support and structured approach made all the difference. I cracked JEE with clarity and confidence.",
    image: menImage,
    icon: <FaUserTie size={18} color="#fff" />,
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    linkLabel: "Student Journey (Soon)",
  },
  {
    year: "2025",
    month: "April",
    tag: "Milestone 04 · CUET",
    name: "Sneha Kulkarni",
    role: "CUET Aspirant",
    quote:
      "Shreepati's mock tests and strategy sessions gave me the edge I needed. I felt supported every step of the way.",
    image: womenImage,
    icon: <FaUserGraduate size={18} color="#fff" />,
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    linkLabel: "Program Outcome (Soon)",
  },
];

const yearTabs = [
  { key: "all", label: "All (4)" },
  { key: "2022", label: "2022" },
  { key: "2023", label: "2023" },
  { key: "2024", label: "2024" },
  { key: "2025", label: "2025" },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [selectedYear, setSelectedYear] = useState("all");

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
  }, [selectedYear]);

  const revCls = (key) => `ses-mpr-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleItems =
    selectedYear === "all"
      ? timeline
      : timeline.filter((item) => item.year === selectedYear);

  const handleInactiveLinkClick = (event) => {
    event.preventDefault();
  };

  return (
    <section id="projects" ref={sectionRef} className="projects-mobile">
      <div className="ses-mpr-ambient ses-mpr-ambient-one" aria-hidden="true" />
      <div className="ses-mpr-ambient ses-mpr-ambient-two" aria-hidden="true" />

      <div className="ses-mpr-wrap">
        <header data-rev="top" className={`ses-mpr-banner ${revCls("top")}`}>
          <span className="ses-mpr-eyebrow">Journeys &amp; Outcomes</span>
          <h2 className="ses-mpr-heading">
            Student &amp; Institutional <span>Projects</span>
          </h2>
          <p className="ses-mpr-lead">
            Highlights of mentorship, test preparation guidance, and student
            milestones across academic years.
          </p>

          <div className="ses-mpr-stats">
            <div className="ses-mpr-stat">
              <strong>04</strong>
              <span>Milestones</span>
            </div>
            <div className="ses-mpr-stat">
              <strong>22–25</strong>
              <span>Timeline Span</span>
            </div>
            <div className="ses-mpr-stat">
              <strong>03</strong>
              <span>Exam &amp; Parent Tracks</span>
            </div>
          </div>

          <div
            className="ses-mpr-tabs"
            role="tablist"
            aria-label="Filter project milestones by year"
          >
            {yearTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selectedYear === tab.key}
                className={selectedYear === tab.key ? "is-selected" : ""}
                onClick={() => setSelectedYear(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <div className="timeline-mobile">
          {visibleItems.map((t, idx) => (
            <article
              key={`${t.year}-${t.name}`}
              data-rev={`proj-${t.year}-${idx}`}
              style={{
                transitionDelay: `${idx * 70}ms`,
                "--accent": t.color,
                "--card-bg": t.cardBg,
              }}
              className={`timeline-card ${revCls(`proj-${t.year}-${idx}`)}`}
            >
              <span className="ses-mpr-shine" aria-hidden="true" />

              <div className="ses-mpr-card-head">
                <span className="ses-mpr-num">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
                <span className="ses-mpr-chip">{t.tag}</span>
              </div>

              <div className="ses-mpr-profile-row">
                <img
                  src={t.image}
                  alt={t.name}
                  className="timeline-image"
                />
                <div className="ses-mpr-meta-stack">
                  <span className="timeline-date">
                    <FaCalendarAlt size={11} />
                    <span>
                      {t.month} {t.year}
                    </span>
                  </span>
                  <h3 className="timeline-name">{t.name}</h3>
                  <p className="timeline-role">{t.role}</p>
                </div>
                <div className="timeline-icon">{t.icon}</div>
              </div>

              <p className="timeline-quote">&ldquo;{t.quote}&rdquo;</p>

              <div className="ses-mpr-card-foot">
                <a
                  href={`#project-${t.year}`}
                  aria-disabled="true"
                  tabIndex={-1}
                  onClick={handleInactiveLinkClick}
                  className="ses-mpr-link-inactive"
                >
                  <span>{t.linkLabel}</span>
                  <FaArrowRight size={11} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .projects-mobile {
          position: relative;
          background: #fdf6f0;
          padding: 64px 16px 72px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-mpr-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          z-index: 0;
        }

        .ses-mpr-ambient-one {
          width: 220px;
          height: 220px;
          top: 30px;
          right: -60px;
          background: rgba(255, 102, 0, 0.12);
        }

        .ses-mpr-ambient-two {
          width: 200px;
          height: 200px;
          bottom: 12%;
          left: -60px;
          background: rgba(211, 47, 47, 0.08);
        }

        .ses-mpr-wrap {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 0 auto;
        }

        .ses-mpr-banner {
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 22px;
          text-align: left;
        }

        .ses-mpr-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-mpr-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1.72rem;
          color: #1c1c1c;
          line-height: 1.18;
        }

        .ses-mpr-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-mpr-lead {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #4c4c4c;
        }

        .ses-mpr-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 16px;
        }

        .ses-mpr-stat {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.3);
          border-radius: 14px;
          padding: 10px 8px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(70, 28, 4, 0.06);
        }

        .ses-mpr-stat strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.12rem;
          color: #FF6600;
          line-height: 1.15;
        }

        .ses-mpr-stat span {
          font-size: 0.7rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-mpr-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 16px;
        }

        .ses-mpr-tabs button {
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

        .ses-mpr-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 5px 14px rgba(211, 47, 47, 0.22);
        }

        .timeline-mobile {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .timeline-card {
          position: relative;
          overflow: hidden;
          width: 100%;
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

        .ses-mpr-shine {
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

        .timeline-card:hover .ses-mpr-shine {
          left: 145%;
        }

        .ses-mpr-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ses-mpr-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-mpr-chip {
          font-size: 0.7rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 3px 10px;
          border-radius: 999px;
        }

        .ses-mpr-profile-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .timeline-image {
          width: 62px;
          height: 62px;
          object-fit: cover;
          border-radius: 50%;
          flex-shrink: 0;
          border: 2px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
        }

        .ses-mpr-meta-stack {
          flex: 1;
          min-width: 0;
        }

        .timeline-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.74rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 2px 9px;
          border-radius: 999px;
          margin-bottom: 4px;
        }

        .timeline-name {
          margin: 0;
          font-size: 1.04rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.25;
        }

        .timeline-role {
          margin: 2px 0 0;
          font-size: 0.82rem;
          color: #555;
        }

        .timeline-icon {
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

        .timeline-quote {
          margin: 0;
          font-size: 0.9rem;
          color: #444;
          line-height: 1.62;
          background: rgba(255, 255, 255, 0.62);
          border-radius: 12px;
          padding: 12px 14px;
          border: 1px solid rgba(255, 102, 0, 0.14);
        }

        .ses-mpr-card-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 10px;
          border-top: 1px dashed rgba(255, 102, 0, 0.24);
        }

        .ses-mpr-link-inactive {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #7a4b38;
          background: rgba(255, 255, 255, 0.65);
          border: 1px dashed rgba(255, 102, 0, 0.42);
          padding: 7px 14px;
          border-radius: 999px;
          text-decoration: none;
          cursor: not-allowed;
          opacity: 0.82;
          pointer-events: none;
          user-select: none;
        }

        .ses-mpr-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-mpr-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (min-width: 769px) {
          .projects-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;