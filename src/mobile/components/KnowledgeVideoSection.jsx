import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaPhoneAlt,
  FaWhatsapp,
  FaSchool,
  FaUsers,
  FaBuilding,
  FaRocket,
  FaChalkboardTeacher,
  FaChartLine,
  FaArrowRight,
  FaPlus,
} from "react-icons/fa";
import { Cloudinary } from "@cloudinary/url-gen";
import { AdvancedVideo } from "@cloudinary/react";

// Initialize Cloudinary instance
const cld = new Cloudinary({
  cloud: { cloudName: "dqmkivr5i" },
});

const videoList = [
  {
    title: "What is Shreepati Educational Services (SES)?",
    description:
      "Overview of our mission, vision, and purpose in education consultancy.",
    src: cld.video("video-1_prjmy9"),
    category: "Foundation",
    filterKey: "foundation",
    episodeTag: "Episode 01",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    icon: <FaSchool size={18} color="#fff" />,
  },
  {
    title: "Experts Behind SES",
    description:
      "Experience, leadership, and guidance that drive our consultancy efforts.",
    src: cld.video("video-2_cgdpje"),
    category: "Leadership",
    filterKey: "foundation",
    episodeTag: "Episode 02",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    icon: <FaUsers size={18} color="#fff" />,
  },
  {
    title: "How We Build Educational Institutions",
    description:
      "Structured planning, foundation, and institutional development support.",
    src: cld.video("video-3_vix37h"),
    category: "Setup & Planning",
    filterKey: "setup",
    episodeTag: "Episode 03",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    icon: <FaBuilding size={18} color="#fff" />,
  },
  {
    title: "How an Institution Actually Starts",
    description:
      "From idea to establishment — documentation, approval and setup journey.",
    src: cld.video("video-4_oko3bv"),
    category: "Approvals & Launch",
    filterKey: "setup",
    episodeTag: "Episode 04",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    icon: <FaRocket size={18} color="#fff" />,
  },
  {
    title: "How an Institution Runs Successfully",
    description:
      "Operations, governance, compliance, and quality improvement systems.",
    src: cld.video("video-5_qpj982"),
    category: "Governance",
    filterKey: "growth",
    episodeTag: "Episode 05",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    icon: <FaChalkboardTeacher size={18} color="#fff" />,
  },
  {
    title: "Growth from Survival to Sustainability",
    description:
      "Helping institutions scale through stability, strategy and innovation.",
    src: cld.video("video-6_ymykl4"),
    category: "Scaling & Strategy",
    filterKey: "growth",
    episodeTag: "Episode 06",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    icon: <FaChartLine size={18} color="#fff" />,
  },
];

const topicTabs = [
  { key: "all", label: "All (6)" },
  { key: "foundation", label: "SES & Team" },
  { key: "setup", label: "Setup" },
  { key: "growth", label: "Growth" },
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
  const [activeTopic, setActiveTopic] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = useNavigate();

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

  const revCls = (key) => `ses-mkv-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleVideos =
    activeTopic === "all"
      ? videoList
      : videoList.filter((item) => item.filterKey === activeTopic);

  return (
    <section id="knowledge-videos" ref={sectionRef} className="ses-mkv-section">
      <div className="ses-mkv-ambient ses-mkv-ambient-one" aria-hidden="true" />
      <div className="ses-mkv-ambient ses-mkv-ambient-two" aria-hidden="true" />

      <div className="ses-mkv-wrap">
        {/* Header */}
        <header data-rev="top" className={`ses-mkv-banner ${revCls("top")}`}>
          <span className="ses-mkv-eyebrow">Video Series &amp; Guidance</span>
          <h2 className="ses-mkv-heading">
            Knowledge &amp; Insight <span>Series</span>
          </h2>
          <p className="ses-mkv-lead">
            Short video guides covering institutional planning, setup steps,
            governance, and sustainable growth.
          </p>

          <div className="ses-mkv-stats">
            <div className="ses-mkv-stat">
              <strong>06</strong>
              <span>Videos</span>
            </div>
            <div className="ses-mkv-stat">
              <strong>03</strong>
              <span>Tracks</span>
            </div>
            <div className="ses-mkv-stat">
              <strong>06</strong>
              <span>FAQs</span>
            </div>
          </div>

          <div
            className="ses-mkv-tabs"
            role="tablist"
            aria-label="Filter video series by topic"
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

        {/* Videos List */}
        <div className="ses-mkv-list">
          {visibleVideos.map((item, index) => (
            <article
              key={item.title}
              data-rev={`vid-${item.episodeTag}-${index}`}
              style={{
                transitionDelay: `${(index % 4) * 65}ms`,
                "--accent": item.color,
                "--card-bg": item.cardBg,
              }}
              className={`ses-mkv-card ${revCls(
                `vid-${item.episodeTag}-${index}`
              )}`}
            >
              <span className="ses-mkv-shine" aria-hidden="true" />

              <div className="ses-mkv-card-head">
                <span className="ses-mkv-num">
                  #{String(index + 1).padStart(2, "0")}
                </span>
                <span className="ses-mkv-chip">{item.category}</span>
              </div>

              <div className="ses-mkv-player-box">
                <AdvancedVideo
                  cldVid={item.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="ses-mkv-player"
                />
              </div>

              <div className="ses-mkv-title-row">
                <div className="ses-mkv-icon">{item.icon}</div>
                <div className="ses-mkv-title-stack">
                  <span className="ses-mkv-ep">{item.episodeTag}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>

              <p className="ses-mkv-desc">{item.description}</p>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div data-rev="vid-cta" className={`ses-mkv-cta-wrap ${revCls("vid-cta")}`}>
          <button
            type="button"
            onClick={() => navigate("/all-knowledge-videos")}
            className="ses-mkv-all-btn"
          >
            <span>View All Videos</span>
            <FaArrowRight size={12} className="ses-mkv-arrow" />
          </button>
        </div>

        {/* Disclaimer & Instagram */}
        <div data-rev="note" className={`ses-mkv-note-card ${revCls("note")}`}>
          <p className="ses-mkv-disclaimer">
            <strong>Disclaimer:</strong> The content in these videos is
            intended for educational and awareness purposes only.
          </p>
          <a
            href="https://www.instagram.com/ses_consultancy?igsh=d2I5dmN5ZmIwcm00"
            target="_blank"
            rel="noopener noreferrer"
            className="ses-mkv-insta-btn"
          >
            <FaInstagram size={17} />
            <span>Follow us on Instagram!</span>
          </a>
        </div>

        {/* FAQ Section */}
        <div className="ses-mkv-faq-wrap">
          <header
            data-rev="faq-head"
            className={`ses-mkv-faq-banner ${revCls("faq-head")}`}
          >
            <span className="ses-mkv-eyebrow">Answers &amp; Clarity</span>
            <h2 className="ses-mkv-faq-heading">
              Frequently Asked <span>Questions</span>
            </h2>
            <p className="ses-mkv-lead">
              Quick answers on setup guidance, affiliation, student counselling,
              and contacting SES.
            </p>
          </header>

          <div className="ses-mkv-faq-list">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  data-rev={`faq-${index}`}
                  style={{
                    transitionDelay: `${index * 50}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-mkv-faq-item ${isOpen ? "is-expanded" : ""} ${revCls(
                    `faq-${index}`
                  )}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="ses-mkv-faq-trigger"
                  >
                    <span className="ses-mkv-faq-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="ses-mkv-faq-q-text">
                      <span className="ses-mkv-faq-tag">{item.tag}</span>
                      <h3>{item.q}</h3>
                    </div>

                    <span className="ses-mkv-faq-plus" aria-hidden="true">
                      <FaPlus size={12} />
                    </span>
                  </button>

                  <div className="ses-mkv-faq-panel">
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Direct Consultation CTA */}
          <div
            data-rev="consult"
            className={`ses-mkv-consult-card ${revCls("consult")}`}
          >
            <span className="ses-mkv-eyebrow">Direct Assistance</span>
            <h4>Still have questions?</h4>
            <p>Talk to our experts for quick guidance.</p>

            <div className="ses-mkv-consult-btns">
              <a href="tel:+919801066182" className="ses-mkv-call-btn">
                <FaPhoneAlt size={14} />
                <span>Call Now</span>
              </a>

              <a
                href="https://wa.me/919801066182"
                target="_blank"
                rel="noopener noreferrer"
                className="ses-mkv-wa-btn"
              >
                <FaWhatsapp size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ses-mkv-section {
          position: relative;
          background: #fdf6f0;
          padding: 64px 16px 72px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-mkv-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          z-index: 0;
        }

        .ses-mkv-ambient-one {
          width: 220px;
          height: 220px;
          top: 30px;
          right: -60px;
          background: rgba(255, 102, 0, 0.12);
        }

        .ses-mkv-ambient-two {
          width: 200px;
          height: 200px;
          bottom: 14%;
          left: -60px;
          background: rgba(211, 47, 47, 0.08);
        }

        .ses-mkv-wrap {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 0 auto;
        }

        .ses-mkv-banner {
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 22px;
          text-align: left;
        }

        .ses-mkv-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-mkv-heading,
        .ses-mkv-faq-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1.68rem;
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-mkv-heading span,
        .ses-mkv-faq-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-mkv-lead {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #4c4c4c;
        }

        .ses-mkv-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 16px;
        }

        .ses-mkv-stat {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.3);
          border-radius: 14px;
          padding: 10px 8px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(70, 28, 4, 0.06);
        }

        .ses-mkv-stat strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.12rem;
          color: #FF6600;
          line-height: 1.15;
        }

        .ses-mkv-stat span {
          font-size: 0.7rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-mkv-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 16px;
        }

        .ses-mkv-tabs button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .ses-mkv-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 5px 14px rgba(211, 47, 47, 0.22);
        }

        .ses-mkv-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .ses-mkv-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 18px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          padding: 16px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.08);
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .ses-mkv-shine {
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

        .ses-mkv-card:hover .ses-mkv-shine {
          left: 145%;
        }

        .ses-mkv-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ses-mkv-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-mkv-chip {
          font-size: 0.7rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 3px 10px;
          border-radius: 999px;
        }

        .ses-mkv-player-box {
          border-radius: 14px;
          overflow: hidden;
          background: #1a120d;
          border: 1px solid rgba(255, 102, 0, 0.24);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.14);
        }

        .ses-mkv-player {
          width: 100%;
          display: block;
          border-radius: 14px;
        }

        .ses-mkv-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ses-mkv-icon {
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

        .ses-mkv-title-stack {
          flex: 1;
          min-width: 0;
        }

        .ses-mkv-ep {
          display: inline-block;
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          color: #9e2418;
          margin-bottom: 2px;
        }

        .ses-mkv-title-stack h3 {
          margin: 0;
          font-size: 1.02rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.32;
        }

        .ses-mkv-desc {
          margin: 0;
          font-size: 0.87rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-mkv-cta-wrap {
          margin-top: 26px;
          display: flex;
          justify-content: center;
        }

        .ses-mkv-all-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          max-width: 340px;
          border: none;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 13px 24px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 10px 22px rgba(211, 47, 47, 0.22);
          transition: transform 0.24s ease, box-shadow 0.24s ease;
        }

        .ses-mkv-all-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(255, 102, 0, 0.3);
        }

        .ses-mkv-all-btn:hover .ses-mkv-arrow {
          transform: translateX(3px);
        }

        .ses-mkv-arrow {
          transition: transform 0.24s ease;
        }

        .ses-mkv-note-card {
          margin-top: 24px;
          padding: 16px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(255, 102, 0, 0.22);
          text-align: center;
        }

        .ses-mkv-disclaimer {
          margin: 0 0 14px;
          font-size: 0.8rem;
          line-height: 1.55;
          color: #555;
        }

        .ses-mkv-insta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 100%;
          max-width: 300px;
          text-decoration: none;
          background: linear-gradient(135deg, #E1306C, #C13584);
          color: #fff;
          font-size: 0.86rem;
          font-weight: 600;
          padding: 11px 18px;
          border-radius: 999px;
          box-shadow: 0 7px 18px rgba(193, 53, 132, 0.22);
        }

        /* FAQ */
        .ses-mkv-faq-wrap {
          margin-top: 52px;
          padding-top: 40px;
          border-top: 2px solid rgba(255, 102, 0, 0.2);
        }

        .ses-mkv-faq-banner {
          margin-bottom: 20px;
          text-align: left;
        }

        .ses-mkv-faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ses-mkv-faq-item {
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 16px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 32%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 8px 20px rgba(65, 26, 5, 0.06);
          overflow: hidden;
        }

        .ses-mkv-faq-trigger {
          width: 100%;
          border: none;
          background: transparent;
          padding: 14px;
          display: flex;
          align-items: center;
          gap: 11px;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
        }

        .ses-mkv-faq-num {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          color: #fff;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.76rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ses-mkv-faq-q-text {
          flex: 1;
          min-width: 0;
        }

        .ses-mkv-faq-tag {
          display: inline-block;
          font-size: 0.64rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #9e2418;
          margin-bottom: 2px;
        }

        .ses-mkv-faq-q-text h3 {
          margin: 0;
          font-size: 0.94rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.32;
        }

        .ses-mkv-faq-plus {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.84);
          border: 1px solid rgba(255, 102, 0, 0.28);
          color: var(--accent, #FF6600);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.28s ease, background 0.28s ease, color 0.28s ease;
        }

        .ses-mkv-faq-item.is-expanded .ses-mkv-faq-plus {
          transform: rotate(45deg);
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
        }

        .ses-mkv-faq-panel {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.36s ease;
        }

        .ses-mkv-faq-item.is-expanded .ses-mkv-faq-panel {
          max-height: 220px;
        }

        .ses-mkv-faq-panel p {
          margin: 0 14px 14px;
          padding: 11px 13px;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.16);
          font-size: 0.86rem;
          line-height: 1.58;
          color: #444;
        }

        /* Consultation Card */
        .ses-mkv-consult-card {
          margin-top: 26px;
          padding: 20px 18px;
          border-radius: 18px;
          background: linear-gradient(155deg, #fff8f2 0%, #ffe6d0 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.34);
          border-left: 5px solid #FF6600;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.08);
          text-align: center;
        }

        .ses-mkv-consult-card h4 {
          margin: 0 0 6px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.24rem;
          color: #1c1c1c;
        }

        .ses-mkv-consult-card p {
          margin: 0 0 18px;
          font-size: 0.9rem;
          color: #4c4c4c;
        }

        .ses-mkv-consult-btns {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .ses-mkv-call-btn,
        .ses-mkv-wa-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 100%;
          max-width: 260px;
          padding: 12px 22px;
          border-radius: 999px;
          color: #fff;
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          box-shadow: 0 7px 18px rgba(0, 0, 0, 0.15);
        }

        .ses-mkv-call-btn {
          background: linear-gradient(90deg, #FFB400, #FF6600, #D32F2F);
        }

        .ses-mkv-wa-btn {
          background: linear-gradient(90deg, #D32F2F, #FF6600, #FFB400);
        }

        .ses-mkv-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-mkv-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}

export default KnowledgeVideoSection;