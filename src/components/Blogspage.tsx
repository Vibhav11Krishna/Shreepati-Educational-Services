import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import blog1 from "../assets/Academic.jpg";
import blog2 from "../assets/University.jpg";
import blog3 from "../assets/Starting.jpg";
import blog4 from "../assets/Government.jpg";
import blog5 from "../assets/Support.jpg";
import blog6 from "../assets/Preparation.jpg";

const blogs = [
  {
    title: "Benefits of Academic Collaborations",
    desc: "How partnerships with universities and industry strengthen curriculum depth, student exposure, and institutional credibility.",
    image: blog1,
    service: "Collaboration",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    link: "../../blogs/blog1",
    date: "March 12, 2026",
  },
  {
    title: "How to Get Affiliation from Universities & Boards",
    desc: "Clear steps for preparing documentation, meeting statutory criteria, and securing board or university affiliation.",
    image: blog2,
    service: "Affiliation",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "../../blogs/blog4",
    date: "March 10, 2026",
  },
  {
    title: "The Blueprint of Starting a New College",
    desc: "Key planning stages from feasibility and regulatory approvals to campus infrastructure and faculty readiness.",
    image: blog3,
    service: "Institutions",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "../../blogs/blog7",
    date: "March 05, 2026",
  },
  {
    title: "Government Approvals Simplified for Schools",
    desc: "How structured documentation and compliance planning help new schools navigate state and central approvals.",
    image: blog4,
    service: "Schools",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    link: "../../blogs/blog11",
    date: "March 02, 2026",
  },
  {
    title: "Expert Consultancy Support & Institutional Growth",
    desc: "Practical project planning and consultancy guidance to avoid early setup bottlenecks and support long-term growth.",
    image: blog5,
    service: "Reports",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    link: "../../blogs/blog15",
    date: "Feb 28, 2026",
  },
  {
    title: "Preparing for Accreditation Success",
    desc: "How organized evidence files, gap analysis, and compliance logs prepare institutions for quality reviews.",
    image: blog6,
    service: "Accreditation",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    link: "../../blogs/blog26",
    date: "Feb 25, 2026",
  },
];

const categoryTabs = [
  { key: "All", label: "All Insights (6)" },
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
  const [activeCategory, setActiveCategory] = useState("All");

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
  }, [activeCategory]);

  const revCls = (key) => `ses-blg-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleBlogs =
    activeCategory === "All"
      ? blogs.slice(0, 6)
      : blogs.filter((item) => item.service === activeCategory);

  return (
    <section id="blogs" ref={sectionRef} className="ses-blg-section">
      <div className="ses-blg-ambient ses-blg-ambient-one" aria-hidden="true" />
      <div className="ses-blg-ambient ses-blg-ambient-two" aria-hidden="true" />

      <div className="ses-blg-wrap">
        {/* Header Banner */}
        <header data-rev="top" className={`ses-blg-banner ${revCls("top")}`}>
          <div className="ses-blg-banner-left">
            <span className="ses-blg-eyebrow">Guides, Approvals &amp; Quality</span>
            <h2 className="ses-blg-heading">
              Our <span>Insights</span>
            </h2>
            <p className="ses-blg-lead">
              Practical articles on institutional partnerships, board and
              university affiliations, school and college setup, project
              planning, and accreditation readiness.
            </p>
          </div>

          <div className="ses-blg-stats-strip">
            <div className="ses-blg-stat-box">
              <strong>06</strong>
              <span>Featured Guides</span>
            </div>
            <div className="ses-blg-stat-box">
              <strong>06</strong>
              <span>Service Tracks</span>
            </div>
            <div className="ses-blg-stat-box">
              <strong>2026</strong>
              <span>Latest Notes</span>
            </div>
          </div>
        </header>

        {/* Category Filter Tabs */}
        <div className="ses-blg-toolbar">
          <span className="ses-blg-toolbar-label">Browse by Topic</span>
          <div
            className="ses-blg-tabs"
            role="tablist"
            aria-label="Filter featured insight articles by service topic"
          >
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === tab.key}
                className={activeCategory === tab.key ? "is-selected" : ""}
                onClick={() => setActiveCategory(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div
          className={`ses-blg-grid ${
            visibleBlogs.length === 1 ? "is-single" : ""
          }`}
        >
          {visibleBlogs.map((blog, idx) => (
            <article
              key={blog.title}
              data-rev={`blg-${blog.service}-${idx}`}
              style={{
                transitionDelay: `${(idx % 3) * 80}ms`,
                "--accent": blog.color,
                "--card-bg": blog.cardBg,
              }}
              className={`ses-blg-card ${revCls(`blg-${blog.service}-${idx}`)}`}
            >
              <span className="ses-blg-card-shine" aria-hidden="true" />

              <div className="ses-blg-img-box">
                <img
                  src={blog.image}
                  alt={`${blog.title} - Shreepati Educational Services insight`}
                  className="ses-blg-img"
                />
                <span className="ses-blg-cat-badge">{blog.service}</span>
              </div>

              <div className="ses-blg-body">
                <div className="ses-blg-meta">
                  <span className="ses-blg-num">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="ses-blg-date">
                    <FaCalendarAlt size={11} />
                    <span>{blog.date}</span>
                  </span>
                </div>

                <h3>{blog.title}</h3>
                <p>{blog.desc}</p>

                <div className="ses-blg-foot">
                  <a href={blog.link} className="ses-blg-link-btn">
                    <span>Explore Article</span>
                    <FaArrowRight className="ses-blg-arrow" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Insights CTA */}
        <div data-rev="cta" className={`ses-blg-cta-wrap ${revCls("cta")}`}>
          <a href="/Allinsights" className="ses-blg-all-btn">
            <span>View All Insights</span>
            <FaArrowRight className="ses-blg-arrow" />
          </a>
        </div>
      </div>

      <style>{`
        .ses-blg-section {
          position: relative;
          background: #fdf6f0;
          padding: 96px 24px 88px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-blg-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesBlgFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-blg-ambient-one {
          width: 340px;
          height: 340px;
          top: 50px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-blg-ambient-two {
          width: 300px;
          height: 300px;
          bottom: 10%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesBlgFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesBlgPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.2);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-blg-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-blg-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 26px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 24px;
        }

        .ses-blg-banner-left {
          max-width: 740px;
        }

        .ses-blg-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-blg-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-blg-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-blg-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-blg-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-blg-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-blg-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-blg-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-blg-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-blg-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 30px;
          padding: 14px 18px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.68);
          border: 1px solid rgba(255, 102, 0, 0.22);
        }

        .ses-blg-toolbar-label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.1px;
          color: #9e2418;
        }

        .ses-blg-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-blg-tabs button {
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

        .ses-blg-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-blg-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-blg-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-blg-grid.is-single {
          grid-template-columns: minmax(320px, 440px);
          justify-content: center;
        }

        .ses-blg-card {
          position: relative;
          background: var(--card-bg, linear-gradient(160deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 20px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition:
            transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.36s ease,
            border-color 0.3s ease;
        }

        .ses-blg-card:hover {
          transform: translateY(-8px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 42px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-blg-card-shine {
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

        .ses-blg-card:hover .ses-blg-card-shine {
          left: 145%;
        }

        .ses-blg-img-box {
          position: relative;
          overflow: hidden;
          height: 198px;
        }

        .ses-blg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-blg-card:hover .ses-blg-img {
          transform: scale(1.08);
        }

        .ses-blg-cat-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 5px 12px;
          border-radius: 999px;
          animation: sesBlgPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-blg-card:hover .ses-blg-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-blg-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-blg-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 10px;
        }

        .ses-blg-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-blg-date {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.76);
          border: 1px solid rgba(255, 102, 0, 0.22);
          padding: 3px 10px;
          border-radius: 999px;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .ses-blg-card:hover .ses-blg-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-blg-body h3 {
          margin: 0 0 8px;
          font-size: 1.16rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.35;
          transition: color 0.25s ease;
        }

        .ses-blg-card:hover .ses-blg-body h3 {
          color: #D32F2F;
        }

        .ses-blg-body p {
          margin: 0 0 18px;
          font-size: 0.93rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-blg-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-blg-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 8px 18px;
          border-radius: 999px;
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.14);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ses-blg-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-blg-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-blg-link-btn:hover .ses-blg-arrow,
        .ses-blg-all-btn:hover .ses-blg-arrow {
          transform: translateX(4px);
        }

        .ses-blg-cta-wrap {
          margin-top: 44px;
          display: flex;
          justify-content: center;
        }

        .ses-blg-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 14px 32px;
          border-radius: 999px;
          box-shadow: 0 10px 24px rgba(211, 47, 47, 0.22);
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .ses-blg-all-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 32px rgba(255, 102, 0, 0.3);
        }

        .ses-blg-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-blg-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-blg-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-blg-section {
            padding: 72px 16px 68px;
          }

          .ses-blg-grid {
            grid-template-columns: 1fr;
          }

          .ses-blg-body {
            padding: 18px;
          }
        }
      `}</style>
    </section>
  );
}

export default Blogspage;