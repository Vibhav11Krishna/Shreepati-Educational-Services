import React, { useEffect, useRef, useState } from "react";
import {
  FaInstagram,
  FaPlay,
  FaSchool,
  FaUsers,
  FaBuilding,
  FaRocket,
  FaChalkboardTeacher,
  FaChartLine,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaPlus,
} from "react-icons/fa";

const videoList = [
  {
    title: "What is Shreepati Educational Services (SES)?",
    description:
      "Overview of our mission, vision, and purpose in education consultancy.",
    url: "https://res.cloudinary.com/dqmkivr5i/video/upload/v1766999321/video-1_prjmy9.mp4",
    category: "Foundation",
    filterKey: "foundation",
    durationTag: "Episode 01",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    icon: <FaSchool size={24} />,
  },
  {
    title: "Experts Behind SES",
    description:
      "Experience, leadership, and guidance that drive our consultancy efforts.",
    url: "https://res.cloudinary.com/dqmkivr5i/video/upload/v1766999349/video-2_cgdpje.mp4",
    category: "Leadership",
    filterKey: "foundation",
    durationTag: "Episode 02",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    icon: <FaUsers size={24} />,
  },
  {
    title: "How We Build Educational Institutions",
    description:
      "Structured planning, foundation, and institutional development support.",
    url: "https://res.cloudinary.com/dqmkivr5i/video/upload/v1766999371/video-3_vix37h.mp4",
    category: "Setup & Planning",
    filterKey: "setup",
    durationTag: "Episode 03",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    icon: <FaBuilding size={24} />,
  },
  {
    title: "How an Institution Actually Starts",
    description:
      "From idea to establishment — documentation, approval and setup journey.",
    url: "https://res.cloudinary.com/dqmkivr5i/video/upload/v1766999373/video-4_oko3bv.mp4",
    category: "Approvals & Launch",
    filterKey: "setup",
    durationTag: "Episode 04",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    icon: <FaRocket size={24} />,
  },
  {
    title: "How an Institution Runs Successfully",
    description:
      "Operations, governance, compliance, and quality improvement systems.",
    url: "https://res.cloudinary.com/dqmkivr5i/video/upload/v1766999367/video-5_qpj982.mp4",
    category: "Governance",
    filterKey: "growth",
    durationTag: "Episode 05",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    icon: <FaChalkboardTeacher size={24} />,
  },
  {
    title: "Growth from Survival to Sustainability",
    description:
      "Helping institutions scale through stability, strategy and innovation.",
    url: "https://res.cloudinary.com/dqmkivr5i/video/upload/v1766999374/video-6_ymykl4.mp4",
    category: "Scaling & Strategy",
    filterKey: "growth",
    durationTag: "Episode 06",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    icon: <FaChartLine size={24} />,
  },
];

const videoTabs = [
  { key: "all", label: "All Videos (6)" },
  { key: "foundation", label: "SES & Leadership" },
  { key: "setup", label: "Institution Setup" },
  { key: "growth", label: "Operations & Growth" },
];

const faqs = [
  {
    q: "What does an educational consultancy do?",
    a: "An educational consultancy guides institutions and students through planning, approvals, compliance, and academic decision-making.",
    tag: "Overview",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    q: "Does SES support college and school setup?",
    a: "Yes, SES provides complete guidance for setting up new colleges and schools, including documentation and approvals.",
    tag: "Setup Support",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    q: "How does SES help with affiliation and accreditation?",
    a: "SES assists institutions in meeting regulatory requirements, preparing documents, and following structured approval processes.",
    tag: "Approvals & Quality",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    q: "Does SES provide student counselling services?",
    a: "Yes, SES offers domestic and overseas counselling to help students choose the right courses and institutions.",
    tag: "Student Guidance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
  {
    q: "Why should institutions choose professional consultancy?",
    a: "Professional consultancy ensures compliance, reduces delays, and helps institutions grow with a strong academic foundation.",
    tag: "Value & Compliance",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    q: "How can I connect with Shreepati Educational Services (SES)?",
    a: "You can connect with SES through direct phone call, WhatsApp, or via our social media platforms for quick support and updates.",
    tag: "Direct Contact",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
];

function KnowledgeVideoSection() {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [activeTab, setActiveTab] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);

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
  }, [activeTab]);

  const revCls = (key) => `ses-kv-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleVideos =
    activeTab === "all"
      ? videoList
      : videoList.filter((item) => item.filterKey === activeTab);

  return (
    <section id="knowledge-videos" ref={sectionRef} className="ses-kv-section">
      <div className="ses-kv-ambient ses-kv-ambient-one" aria-hidden="true" />
      <div className="ses-kv-ambient ses-kv-ambient-two" aria-hidden="true" />

      <div className="ses-kv-wrap">
        {/* Video Section Header */}
        <header data-rev="top" className={`ses-kv-banner ${revCls("top")}`}>
          <div className="ses-kv-banner-left">
            <span className="ses-kv-eyebrow">Video Series &amp; Guidance</span>
            <h2 className="ses-kv-heading">
              Knowledge &amp; <span>Insight</span>
            </h2>
            <p className="ses-kv-lead">
              Step-by-step video walkthroughs covering institutional planning,
              regulatory approvals, daily governance, and sustainable growth.
            </p>
          </div>

          <div className="ses-kv-stats-strip">
            <div className="ses-kv-stat-box">
              <strong>06</strong>
              <span>Video Guides</span>
            </div>
            <div className="ses-kv-stat-box">
              <strong>03</strong>
              <span>Focus Tracks</span>
            </div>
            <div className="ses-kv-stat-box">
              <strong>06</strong>
              <span>Key FAQs</span>
            </div>
          </div>
        </header>

        {/* Filter Toolbar */}
        <div className="ses-kv-toolbar">
          <span className="ses-kv-toolbar-label">Browse Episodes</span>
          <div
            className="ses-kv-tabs"
            role="tablist"
            aria-label="Filter knowledge videos by topic"
          >
            {videoTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={activeTab === tab.key ? "is-selected" : ""}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video Roadmap Grid */}
        <div
          className={`ses-kv-grid ${
            visibleVideos.length === 1 ? "is-single" : ""
          }`}
        >
          {visibleVideos.map((item, idx) => (
            <article
              key={item.title}
              data-rev={`vid-${item.durationTag}-${idx}`}
              style={{
                transitionDelay: `${(idx % 3) * 80}ms`,
                "--accent": item.color,
                "--card-bg": item.cardBg,
              }}
              className={`ses-kv-card ${revCls(
                `vid-${item.durationTag}-${idx}`
              )}`}
            >
              <span className="ses-kv-shine" aria-hidden="true" />

              <div className="ses-kv-card-head">
                <span className="ses-kv-num">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
                <span className="ses-kv-chip">{item.category}</span>
              </div>

              <div className="ses-kv-title-row">
                <div className="ses-kv-icon-tile">{item.icon}</div>
                <div className="ses-kv-title-stack">
                  <span className="ses-kv-ep-tag">{item.durationTag}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>

              <p className="ses-kv-desc">{item.description}</p>

              <div className="ses-kv-card-foot">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ses-kv-watch-btn"
                >
                  <FaPlay size={11} />
                  <span>Watch Video</span>
                  <FaArrowRight size={11} className="ses-kv-arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Video Actions */}
        <div data-rev="vid-cta" className={`ses-kv-actions ${revCls("vid-cta")}`}>
          <a href="/all-knowledge-videos" className="ses-kv-primary-cta">
            <span>View All Videos</span>
            <FaArrowRight size={12} className="ses-kv-arrow" />
          </a>

          <a
            href="https://www.instagram.com/ses_consultancy"
            target="_blank"
            rel="noopener noreferrer"
            className="ses-kv-insta-cta"
          >
            <FaInstagram size={17} />
            <span>Follow us on Instagram for Latest Updates</span>
          </a>
        </div>

        {/* FAQ Section */}
        <div className="ses-kv-faq-wrap">
          <header
            data-rev="faq-head"
            className={`ses-kv-faq-banner ${revCls("faq-head")}`}
          >
            <div>
              <span className="ses-kv-eyebrow">Answers &amp; Clarity</span>
              <h2 className="ses-kv-faq-heading">
                Frequently Asked <span>Questions</span>
              </h2>
            </div>
            <p className="ses-kv-faq-sub">
              Quick answers on institutional approvals, affiliation, student
              counselling, and connecting with our team.
            </p>
          </header>

          <div className="ses-kv-faq-list">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  data-rev={`faq-${index}`}
                  style={{
                    transitionDelay: `${index * 55}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-kv-faq-item ${isOpen ? "is-expanded" : ""} ${revCls(
                    `faq-${index}`
                  )}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="ses-kv-faq-trigger"
                  >
                    <div className="ses-kv-faq-q-left">
                      <span className="ses-kv-faq-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="ses-kv-faq-q-text">
                        <span className="ses-kv-faq-tag">{item.tag}</span>
                        <h3>{item.q}</h3>
                      </div>
                    </div>

                    <span className="ses-kv-faq-toggle" aria-hidden="true">
                      <FaPlus size={13} />
                    </span>
                  </button>

                  <div className="ses-kv-faq-panel">
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Direct Consultation CTA */}
          <div
            data-rev="consult-cta"
            className={`ses-kv-consult-card ${revCls("consult-cta")}`}
          >
            <div className="ses-kv-consult-copy">
              <span className="ses-kv-eyebrow">Direct Assistance</span>
              <h3>Still have questions?</h3>
              <p>Talk to our experts for quick, structured guidance.</p>
            </div>

            <div className="ses-kv-consult-btns">
              <a href="tel:+919801066182" className="ses-kv-call-btn">
                <FaPhoneAlt size={14} />
                <span>Call Now</span>
              </a>

              <a
                href="https://wa.me/919801066182"
                target="_blank"
                rel="noopener noreferrer"
                className="ses-kv-wa-btn"
              >
                <FaWhatsapp size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ses-kv-section {
          position: relative;
          background: #fdf6f0;
          padding: 96px 24px 92px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-kv-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesKvFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-kv-ambient-one {
          width: 340px;
          height: 340px;
          top: 50px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-kv-ambient-two {
          width: 320px;
          height: 320px;
          bottom: 12%;
          left: -85px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesKvFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        .ses-kv-wrap {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
        }

        .ses-kv-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 26px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 24px;
        }

        .ses-kv-banner-left {
          max-width: 720px;
        }

        .ses-kv-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-kv-heading,
        .ses-kv-faq-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.95rem, 3.6vw, 2.75rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-kv-heading span,
        .ses-kv-faq-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-kv-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-kv-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-kv-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-kv-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-kv-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.4rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-kv-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-kv-toolbar {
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

        .ses-kv-toolbar-label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.1px;
          color: #9e2418;
        }

        .ses-kv-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-kv-tabs button {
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

        .ses-kv-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-kv-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-kv-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-kv-grid.is-single {
          grid-template-columns: minmax(320px, 460px);
          justify-content: center;
        }

        .ses-kv-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 20px;
          padding: 22px 24px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition:
            transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.36s ease,
            border-color 0.3s ease;
        }

        .ses-kv-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-kv-shine {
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

        .ses-kv-card:hover .ses-kv-shine {
          left: 145%;
        }

        .ses-kv-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ses-kv-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-kv-chip {
          font-size: 0.73rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-kv-title-row {
          display: flex;
          align-items: flex-start;
          gap: 13px;
        }

        .ses-kv-icon-tile {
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

        .ses-kv-card:hover .ses-kv-icon-tile {
          transform: scale(1.08) rotate(-6deg);
        }

        .ses-kv-title-stack {
          flex: 1;
          min-width: 0;
        }

        .ses-kv-ep-tag {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #9e2418;
          margin-bottom: 3px;
        }

        .ses-kv-title-stack h3 {
          margin: 0;
          font-size: 1.08rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.35;
        }

        .ses-kv-desc {
          margin: 0;
          font-size: 0.91rem;
          line-height: 1.62;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-kv-card-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-kv-watch-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          font-size: 0.84rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 8px 16px;
          border-radius: 999px;
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.14);
          transition: transform 0.24s ease, box-shadow 0.24s ease;
        }

        .ses-kv-watch-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-kv-arrow {
          transition: transform 0.24s ease;
        }

        .ses-kv-watch-btn:hover .ses-kv-arrow,
        .ses-kv-primary-cta:hover .ses-kv-arrow {
          transform: translateX(3px);
        }

        .ses-kv-actions {
          margin-top: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ses-kv-primary-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 13px 28px;
          border-radius: 999px;
          box-shadow: 0 10px 24px rgba(211, 47, 47, 0.22);
          transition: transform 0.26s ease, box-shadow 0.26s ease;
        }

        .ses-kv-primary-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(255, 102, 0, 0.3);
        }

        .ses-kv-insta-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #E1306C, #C13584);
          padding: 12px 24px;
          border-radius: 999px;
          box-shadow: 0 8px 20px rgba(193, 53, 132, 0.22);
          transition: transform 0.26s ease, box-shadow 0.26s ease;
        }

        .ses-kv-insta-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(193, 53, 132, 0.3);
        }

        /* FAQ Block */
        .ses-kv-faq-wrap {
          margin-top: 84px;
          padding-top: 64px;
          border-top: 2px solid rgba(255, 102, 0, 0.2);
          max-width: 960px;
          margin-inline: auto;
        }

        .ses-kv-faq-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          margin-bottom: 30px;
        }

        .ses-kv-faq-sub {
          margin: 0;
          max-width: 420px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-kv-faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ses-kv-faq-item {
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 18px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 32%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.06);
          overflow: hidden;
          transition: box-shadow 0.28s ease, border-color 0.28s ease;
        }

        .ses-kv-faq-item.is-expanded {
          border-color: var(--accent, #FF6600);
          box-shadow: 0 16px 32px color-mix(in srgb, var(--accent, #FF6600) 18%, transparent);
        }

        .ses-kv-faq-trigger {
          width: 100%;
          border: none;
          background: transparent;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
        }

        .ses-kv-faq-q-left {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
        }

        .ses-kv-faq-num {
          width: 36px;
          height: 36px;
          border-radius: 11px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          color: #fff;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ses-kv-faq-q-text {
          min-width: 0;
        }

        .ses-kv-faq-tag {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: #9e2418;
          margin-bottom: 2px;
        }

        .ses-kv-faq-q-text h3 {
          margin: 0;
          font-size: 1.03rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.35;
        }

        .ses-kv-faq-toggle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid rgba(255, 102, 0, 0.28);
          color: var(--accent, #FF6600);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;
        }

        .ses-kv-faq-item.is-expanded .ses-kv-faq-toggle {
          transform: rotate(45deg);
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
        }

        .ses-kv-faq-panel {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-kv-faq-item.is-expanded .ses-kv-faq-panel {
          max-height: 220px;
        }

        .ses-kv-faq-panel p {
          margin: 0 20px 18px;
          padding: 13px 16px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(255, 102, 0, 0.16);
          font-size: 0.93rem;
          line-height: 1.65;
          color: #444;
        }

        /* Consultation CTA Card */
        .ses-kv-consult-card {
          margin-top: 34px;
          padding: 26px 28px;
          border-radius: 22px;
          background: linear-gradient(155deg, #fff8f2 0%, #ffe6d0 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.34);
          border-left: 5px solid #FF6600;
          box-shadow: 0 14px 32px rgba(65, 26, 5, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .ses-kv-consult-copy h3 {
          margin: 0 0 4px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.38rem;
          color: #1c1c1c;
        }

        .ses-kv-consult-copy p {
          margin: 0;
          font-size: 0.93rem;
          color: #4c4c4c;
        }

        .ses-kv-consult-btns {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .ses-kv-call-btn,
        .ses-kv-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 24px;
          border-radius: 999px;
          color: #fff;
          font-weight: 600;
          font-size: 0.92rem;
          text-decoration: none;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ses-kv-call-btn {
          background: linear-gradient(90deg, #FFB400, #FF6600, #D32F2F);
        }

        .ses-kv-wa-btn {
          background: linear-gradient(90deg, #D32F2F, #FF6600, #FFB400);
        }

        .ses-kv-call-btn:hover,
        .ses-kv-wa-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(211, 47, 47, 0.26);
        }

        .ses-kv-reveal {
          opacity: 0;
          transform: translateY(26px);
          transition:
            opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-kv-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-kv-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 720px) {
          .ses-kv-section {
            padding: 72px 16px 68px;
          }

          .ses-kv-grid {
            grid-template-columns: 1fr;
          }

          .ses-kv-card {
            padding: 18px 20px;
          }

          .ses-kv-consult-card {
            padding: 20px;
          }

          .ses-kv-faq-trigger {
            padding: 15px 16px;
          }

          .ses-kv-faq-panel p {
            margin: 0 16px 16px;
          }
        }
      `}</style>
    </section>
  );
}

export default KnowledgeVideoSection;