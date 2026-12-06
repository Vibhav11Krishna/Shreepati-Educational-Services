import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";

// Blog Image Imports
import blog1 from "../../assets/Academic.jpg";
import blog2 from "../../assets/University.jpg";
import blog3 from "../../assets/Starting.jpg";
import blog4 from "../../assets/Government.jpg";
import blog5 from "../../assets/Support.jpg";
import blog6 from "../../assets/Preparation.jpg";

const blogs = [
  {
    title: "Benefits of Academic Collaborations",
    desc: "How partnerships with universities and industry strengthen learning and institutional credibility.",
    image: blog1,
    service: "Collaboration",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    link: "../../blogs/blog1",
    date: "March 12, 2026",
  },
  {
    title: "How to Get Affiliation from Universities & Boards",
    desc: "Step-by-step support to prepare records and obtain affiliation from boards and universities.",
    image: blog2,
    service: "Affiliation",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "../../blogs/blog4",
    date: "March 10, 2026",
  },
  {
    title: "The Blueprint of Starting a New College",
    desc: "Key planning steps from feasibility and approvals to campus infrastructure and staffing.",
    image: blog3,
    service: "Institutions",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "../../blogs/blog7",
    date: "March 05, 2026",
  },
  {
    title: "Government Approvals Simplified for Schools",
    desc: "How structured compliance and documentation help new schools handle state and central approvals.",
    image: blog4,
    service: "Schools",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    link: "../../blogs/blog11",
    date: "March 02, 2026",
  },
  {
    title: "Expert Consultancy Support & Institutional Growth",
    desc: "Avoid early setup mistakes and get practical planning guidance for institutional growth.",
    image: blog5,
    service: "Reports",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "../../blogs/blog15",
    date: "Feb 28, 2026",
  },
  {
    title: "Preparing for Accreditation Success",
    desc: "Organize evidence files, gap checks, and compliance logs ahead of quality inspections.",
    image: blog6,
    service: "Accreditation",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "../../blogs/blog26",
    date: "Feb 25, 2026",
  },
];

const topicTabs = [
  { key: "All", label: "All (6)" },
  { key: "Collaboration", label: "Collaboration" },
  { key: "Affiliation", label: "Affiliation" },
  { key: "Institutions", label: "Institutions" },
  { key: "Schools", label: "Schools" },
  { key: "Reports", label: "Reports" },
  { key: "Accreditation", label: "Accreditation" },
];

function Blogspage() {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [activeTopic, setActiveTopic] = useState("All");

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
  }, [activeTopic]);

  const revCls = (key) => `ses-mbl-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const featuredBlogs =
    activeTopic === "All"
      ? blogs.slice(0, 6)
      : blogs.filter((b) => b.service === activeTopic);

  return (
    <section id="blogs" ref={sectionRef} className="ses-mbl-section">
      <div className="ses-mbl-ambient ses-mbl-ambient-one" aria-hidden="true" />
      <div className="ses-mbl-ambient ses-mbl-ambient-two" aria-hidden="true" />

      <div className="ses-mbl-wrap">
        {/* Header */}
        <header data-rev="top" className={`ses-mbl-banner ${revCls("top")}`}>
          <span className="ses-mbl-eyebrow">Guides, Approvals &amp; Quality</span>
          <h2 className="ses-mbl-heading">
            Our <span>Insights</span>
          </h2>
          <p className="ses-mbl-lead">
            Practical guides on partnerships, affiliations, institution setup,
            project planning, and accreditation readiness.
          </p>

          <div className="ses-mbl-stats">
            <div className="ses-mbl-stat">
              <strong>06</strong>
              <span>Featured Guides</span>
            </div>
            <div className="ses-mbl-stat">
              <strong>06</strong>
              <span>Service Topics</span>
            </div>
            <div className="ses-mbl-stat">
              <strong>2026</strong>
              <span>Latest Notes</span>
            </div>
          </div>

          <div
            className="ses-mbl-tabs"
            role="tablist"
            aria-label="Filter insight articles by topic"
          >
            {topicTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTopic === tab.key}
                className={activeTopic === tab.key ? "is-selected" : ""}
                onClick={() => setActiveTopic(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Cards Stack */}
        <div className="ses-mbl-list">
          {featuredBlogs.map((blog, idx) => (
            <article
              key={`${blog.title}-${idx}`}
              data-rev={`blg-${blog.service}-${idx}`}
              style={{
                transitionDelay: `${(idx % 4) * 65}ms`,
                "--accent": blog.color,
                "--card-bg": blog.cardBg,
              }}
              className={`ses-mbl-card ${revCls(`blg-${blog.service}-${idx}`)}`}
            >
              <span className="ses-mbl-shine" aria-hidden="true" />

              <div className="ses-mbl-img-box">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="ses-mbl-img"
                />
                <span className="ses-mbl-badge">{blog.service}</span>
              </div>

              <div className="ses-mbl-body">
                <div className="ses-mbl-meta">
                  <span className="ses-mbl-num">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="ses-mbl-date">
                    <FaCalendarAlt size={11} />
                    <span>{blog.date}</span>
                  </span>
                </div>

                <h3>{blog.title}</h3>
                <p>{blog.desc}</p>

                <div className="ses-mbl-foot">
                  <a href={blog.link} className="ses-mbl-link-btn">
                    <span>Explore Article</span>
                    <FaArrowRight size={11} className="ses-mbl-arrow" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div data-rev="cta" className={`ses-mbl-cta-wrap ${revCls("cta")}`}>
          <a href="/Allinsights" className="ses-mbl-all-btn">
            <span>View All Insights</span>
            <FaArrowRight size={12} className="ses-mbl-arrow" />
          </a>
        </div>
      </div>

      <style>{`
        .ses-mbl-section {
          position: relative;
          background: #fdf6f0;
          padding: 64px 16px 72px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-mbl-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          z-index: 0;
        }

        .ses-mbl-ambient-one {
          width: 220px;
          height: 220px;
          top: 30px;
          right: -60px;
          background: rgba(255, 102, 0, 0.12);
        }

        .ses-mbl-ambient-two {
          width: 200px;
          height: 200px;
          bottom: 14%;
          left: -60px;
          background: rgba(211, 47, 47, 0.09);
        }

        @keyframes sesMblPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 10px rgba(211, 47, 47, 0.22);
          }
          50% {
            box-shadow: 0 6px 16px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-mbl-wrap {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 0 auto;
        }

        .ses-mbl-banner {
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 22px;
          text-align: left;
        }

        .ses-mbl-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-mbl-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1.75rem;
          color: #1c1c1c;
          line-height: 1.18;
        }

        .ses-mbl-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-mbl-lead {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #4c4c4c;
        }

        .ses-mbl-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 16px;
        }

        .ses-mbl-stat {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.3);
          border-radius: 14px;
          padding: 10px 8px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(70, 28, 4, 0.06);
        }

        .ses-mbl-stat strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.15rem;
          color: #FF6600;
          line-height: 1.15;
        }

        .ses-mbl-stat span {
          font-size: 0.7rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-mbl-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 16px;
        }

        .ses-mbl-tabs button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 6px 11px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .ses-mbl-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 5px 14px rgba(211, 47, 47, 0.22);
        }

        .ses-mbl-list {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .ses-mbl-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(160deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 18px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          text-align: left;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .ses-mbl-card:active {
          transform: scale(0.99);
        }

        .ses-mbl-shine {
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

        .ses-mbl-card:hover .ses-mbl-shine {
          left: 145%;
        }

        .ses-mbl-img-box {
          position: relative;
          height: 178px;
          overflow: hidden;
        }

        .ses-mbl-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }

        .ses-mbl-card:hover .ses-mbl-img {
          transform: scale(1.05);
        }

        .ses-mbl-badge {
          position: absolute;
          top: 11px;
          left: 11px;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 4px 11px;
          border-radius: 999px;
          animation: sesMblPulseBadge 3.2s ease-in-out infinite;
        }

        .ses-mbl-body {
          padding: 16px 18px 18px;
          display: flex;
          flex-direction: column;
        }

        .ses-mbl-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }

        .ses-mbl-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-mbl-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.74rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.76);
          border: 1px solid rgba(255, 102, 0, 0.22);
          padding: 3px 9px;
          border-radius: 999px;
        }

        .ses-mbl-body h3 {
          margin: 0 0 6px;
          font-size: 1.06rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.35;
        }

        .ses-mbl-body p {
          margin: 0 0 16px;
          font-size: 0.87rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-mbl-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 10px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-mbl-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 7px 16px;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
        }

        .ses-mbl-arrow {
          transition: transform 0.24s ease;
        }

        .ses-mbl-link-btn:hover .ses-mbl-arrow,
        .ses-mbl-all-btn:hover .ses-mbl-arrow {
          transform: translateX(3px);
        }

        .ses-mbl-cta-wrap {
          margin-top: 28px;
          display: flex;
          justify-content: center;
        }

        .ses-mbl-all-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          max-width: 340px;
          text-decoration: none;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 13px 24px;
          border-radius: 999px;
          box-shadow: 0 10px 22px rgba(211, 47, 47, 0.22);
        }

        .ses-mbl-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-mbl-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}

export default Blogspage;