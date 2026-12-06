import React, { useEffect, useRef, useState } from "react";
import {
  FaUserGraduate,
  FaUserFriends,
  FaUserTie,
  FaArrowRight,
  FaCalendarAlt,
} from "react-icons/fa";
import menImage from "../assets/men.jpg";
import womenImage from "../assets/women.jpg";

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
    icon: <FaUserGraduate size={22} color="#fff" />,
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
    icon: <FaUserFriends size={22} color="#fff" />,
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
    icon: <FaUserTie size={22} color="#fff" />,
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
    icon: <FaUserGraduate size={22} color="#fff" />,
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    linkLabel: "Program Outcome (Soon)",
  },
];

const yearTabs = [
  { key: "all", label: "All Milestones (4)" },
  { key: "2022", label: "2022" },
  { key: "2023", label: "2023" },
  { key: "2024", label: "2024" },
  { key: "2025", label: "2025" },
];

function Projects() {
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
      { threshold: 0.1 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedYear]);

  const revCls = (key) => `ses-dpr-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleItems =
    selectedYear === "all"
      ? timeline
      : timeline.filter((item) => item.year === selectedYear);

  const handleInactiveLinkClick = (event) => {
    event.preventDefault();
  };

  return (
    <section id="projects" ref={sectionRef} className="ses-dpr-section">
      <div className="ses-dpr-ambient ses-dpr-ambient-one" aria-hidden="true" />
      <div className="ses-dpr-ambient ses-dpr-ambient-two" aria-hidden="true" />

      <div className="ses-dpr-wrap">
        <header data-rev="top" className={`ses-dpr-banner ${revCls("top")}`}>
          <div className="ses-dpr-banner-left">
            <span className="ses-dpr-eyebrow">Journeys &amp; Outcomes</span>
            <h2 className="ses-dpr-heading">
              Student &amp; Institutional <span>Projects</span>
            </h2>
            <p className="ses-dpr-lead">
              Highlights of mentorship, test preparation guidance, and student
              milestones across academic years.
            </p>
          </div>

          <div className="ses-dpr-stats-strip">
            <div className="ses-dpr-stat-box">
              <strong>04</strong>
              <span>Milestones</span>
            </div>
            <div className="ses-dpr-stat-box">
              <strong>22–25</strong>
              <span>Timeline Span</span>
            </div>
            <div className="ses-dpr-stat-box">
              <strong>03</strong>
              <span>Exam &amp; Parent Tracks</span>
            </div>
          </div>
        </header>

        <div className="ses-dpr-toolbar">
          <span className="ses-dpr-toolbar-label">Filter by Year</span>
          <div
            className="ses-dpr-tabs"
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
        </div>

        <div
          className={`ses-dpr-timeline ${
            visibleItems.length === 1 ? "is-single" : ""
          }`}
        >
          {visibleItems.map((t, index) => {
            const sideClass = index % 2 === 0 ? "left" : "right";
            return (
              <div
                key={`${t.year}-${t.name}`}
                data-rev={`proj-${t.year}-${index}`}
                style={{
                  transitionDelay: `${index * 90}ms`,
                  "--accent": t.color,
                  "--card-bg": t.cardBg,
                }}
                className={`ses-dpr-row ${sideClass} ${revCls(
                  `proj-${t.year}-${index}`
                )}`}
              >
                <div className="ses-dpr-date-pill">
                  <FaCalendarAlt size={13} />
                  <span>
                    {t.month} {t.year}
                  </span>
                </div>

                <article className="ses-dpr-card">
                  <span className="ses-dpr-shine" aria-hidden="true" />

                  <div className="ses-dpr-card-head">
                    <span className="ses-dpr-num">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-dpr-chip">{t.tag}</span>
                  </div>

                  <div className="ses-dpr-profile-top">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="ses-dpr-image"
                    />
                    <div className="ses-dpr-identity">
                      <h3>{t.name}</h3>
                      <p className="ses-dpr-role">{t.role}</p>
                    </div>
                    <div className="ses-dpr-icon-tile">{t.icon}</div>
                  </div>

                  <blockquote className="ses-dpr-quote">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <div className="ses-dpr-card-foot">
                    <a
                      href={`#project-${t.year}`}
                      aria-disabled="true"
                      tabIndex={-1}
                      onClick={handleInactiveLinkClick}
                      className="ses-dpr-link-inactive"
                    >
                      <span>{t.linkLabel}</span>
                      <FaArrowRight size={12} />
                    </a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .ses-dpr-section {
          position: relative;
          background: #fdf6f0;
          padding: 104px 24px 92px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-dpr-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesDprFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-dpr-ambient-one {
          width: 340px;
          height: 340px;
          top: 50px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-dpr-ambient-two {
          width: 300px;
          height: 300px;
          bottom: 8%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesDprFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        .ses-dpr-wrap {
          position: relative;
          z-index: 1;
          max-width: 1180px;
          margin: 0 auto;
        }

        .ses-dpr-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 26px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 24px;
        }

        .ses-dpr-banner-left {
          max-width: 720px;
        }

        .ses-dpr-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-dpr-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.6vw, 2.75rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-dpr-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-dpr-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.7;
          color: #4c4c4c;
        }

        .ses-dpr-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-dpr-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-dpr-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-dpr-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.4rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-dpr-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-dpr-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 46px;
          padding: 14px 18px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(255, 102, 0, 0.2);
        }

        .ses-dpr-toolbar-label {
          font-size: 0.82rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #9e2418;
        }

        .ses-dpr-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-dpr-tabs button {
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

        .ses-dpr-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-dpr-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-dpr-timeline {
          position: relative;
          padding: 16px 0;
        }

        .ses-dpr-timeline::before {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 4px;
          border-radius: 999px;
          background: linear-gradient(180deg, #FF6600, #D32F2F);
          transform: translateX(-50%);
          z-index: 0;
        }

        .ses-dpr-timeline.is-single::before {
          display: none;
        }

        .ses-dpr-row {
          position: relative;
          width: 100%;
          display: flex;
          margin-bottom: 68px;
          z-index: 1;
        }

        .ses-dpr-row:last-child {
          margin-bottom: 0;
        }

        .ses-dpr-row.left {
          justify-content: flex-start;
        }

        .ses-dpr-row.right {
          justify-content: flex-end;
        }

        .ses-dpr-date-pill {
          position: absolute;
          left: 50%;
          top: 18px;
          transform: translateX(-50%);
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: linear-gradient(155deg, #fff8f2 0%, #ffe6d0 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.42);
          color: #9e2418;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 8px 16px;
          border-radius: 999px;
          box-shadow: 0 8px 20px rgba(65, 26, 5, 0.1);
          z-index: 2;
          white-space: nowrap;
        }

        .ses-dpr-card {
          position: relative;
          overflow: hidden;
          width: calc(50% - 58px);
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 20px;
          padding: 24px 26px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: left;
          transition:
            transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.36s ease,
            border-color 0.3s ease;
        }

        .ses-dpr-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-dpr-shine {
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
        }

        .ses-dpr-card:hover .ses-dpr-shine {
          left: 145%;
        }

        .ses-dpr-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-dpr-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-dpr-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-dpr-profile-top {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .ses-dpr-image {
          width: 72px;
          height: 72px;
          object-fit: cover;
          border-radius: 50%;
          flex-shrink: 0;
          border: 2.5px solid rgba(255, 255, 255, 0.92);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
          transition: transform 0.35s ease;
        }

        .ses-dpr-card:hover .ses-dpr-image {
          transform: scale(1.05);
        }

        .ses-dpr-identity {
          flex: 1;
          min-width: 0;
        }

        .ses-dpr-identity h3 {
          margin: 0 0 3px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.25;
        }

        .ses-dpr-role {
          margin: 0;
          font-size: 0.88rem;
          font-weight: 500;
          color: #555;
        }

        .ses-dpr-icon-tile {
          width: 46px;
          height: 46px;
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

        .ses-dpr-card:hover .ses-dpr-icon-tile {
          transform: scale(1.08) rotate(-6deg);
        }

        .ses-dpr-quote {
          margin: 0;
          font-size: 0.96rem;
          line-height: 1.68;
          color: #3f3f3f;
          background: rgba(255, 255, 255, 0.66);
          border-radius: 14px;
          padding: 14px 16px;
          border: 1px solid rgba(255, 102, 0, 0.16);
        }

        .ses-dpr-card-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-dpr-link-inactive {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.84rem;
          font-weight: 600;
          color: #7a4b38;
          background: rgba(255, 255, 255, 0.68);
          border: 1px dashed rgba(255, 102, 0, 0.44);
          padding: 8px 16px;
          border-radius: 999px;
          text-decoration: none;
          cursor: not-allowed;
          opacity: 0.84;
          pointer-events: none;
          user-select: none;
        }

        .ses-dpr-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-dpr-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 880px) {
          .ses-dpr-timeline::before {
            left: 22px;
          }

          .ses-dpr-row,
          .ses-dpr-row.left,
          .ses-dpr-row.right {
            justify-content: flex-end;
            margin-bottom: 36px;
          }

          .ses-dpr-date-pill {
            left: 22px;
            top: -12px;
            transform: none;
            font-size: 0.76rem;
            padding: 6px 12px;
          }

          .ses-dpr-card {
            width: calc(100% - 48px);
            margin-top: 22px;
            padding: 20px;
          }
        }

        @media (max-width: 560px) {
          .ses-dpr-section {
            padding: 84px 16px 72px;
          }

          .ses-dpr-timeline::before,
          .ses-dpr-date-pill {
            display: none;
          }

          .ses-dpr-row,
          .ses-dpr-row.left,
          .ses-dpr-row.right {
            justify-content: stretch;
            margin-bottom: 20px;
          }

          .ses-dpr-card {
            width: 100%;
            margin-top: 0;
          }
        }
      `}</style>
    </section>
  );
}

export default Projects;