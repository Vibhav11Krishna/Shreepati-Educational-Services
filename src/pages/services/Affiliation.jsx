import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Affiliation.png";
import cbseLogo from "../../assets/Cbse.png";
import biharLogo from "../../assets/Bihar.jpg";
import madhyaLogo from "../../assets/Madhya.jpg";
import blog1 from "../../assets/Affiliation1.jpg";
import blog2 from "../../assets/Affiliation2.jpg";
import blog3 from "../../assets/Affiliation3.jpg";

import {
  FaChalkboardTeacher,
  FaLightbulb,
  FaUniversity,
  FaCheckCircle,
  FaGraduationCap,
  FaTools,
  FaFileAlt,
  FaCertificate,
  FaArrowRight,
  FaCalendarAlt,
  FaClipboardCheck,
} from "react-icons/fa";

const affiliationSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "School & Institution Affiliation Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "CBSE and state board affiliation guidance, NOC and recognition support, infrastructure compliance, and inspection readiness for educational institutions",
};

const steps = [
  {
    key: "eligibility",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Eligibility & Requirement Assessment",
    tag: "Stage 01 · Assessment",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Evaluate institutional readiness, land and campus norms, and affiliation eligibility across boards and universities.",
    deliverable: "Eligibility & Gap Assessment Brief",
  },
  {
    key: "documentation",
    icon: <FaFileAlt size={24} />,
    title: "Documentation & Application Filing",
    tag: "Stage 02 · Filing",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Prepare affiliation proposals, statutory certificates, society or trust records, and structured application dossiers.",
    deliverable: "Complete Affiliation Filing Dossier",
  },
  {
    key: "compliance",
    icon: <FaUniversity size={24} />,
    title: "Infrastructure & Statutory Compliance",
    tag: "Stage 03 · Standards",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Align classrooms, laboratories, library resources, safety norms, and staffing records with affiliation rules.",
    deliverable: "Norms & Facility Alignment Checklist",
  },
  {
    key: "inspection",
    icon: <FaLightbulb size={24} />,
    title: "Inspection & Query Resolution",
    tag: "Stage 04 · Verification",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Support inspection readiness, organize supporting records, and respond accurately to board or university clarifications.",
    deliverable: "Inspection File & Clarification Support",
  },
  {
    key: "post-approval",
    icon: <FaTools size={24} />,
    title: "Approval & Renewal Continuity",
    tag: "Stage 05 · Continuity",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Maintain ongoing compliance calendars, extension or upgradation filings, and long-term board standing.",
    deliverable: "Extension & Compliance Calendar",
  },
];

const boardsList = [
  { src: cbseLogo, name: "CBSE Affiliation" },
  { src: biharLogo, name: "Bihar Board & State" },
  { src: madhyaLogo, name: "Regional & University Norms" },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Board & Regulatory Familiarity",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Clear understanding of affiliation documentation, eligibility norms, and procedural workflows.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Structured Application Support",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Fewer missing records or avoidable rejections through organized filing and pre-submission checks.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Guidance",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Support from initial eligibility review through inspection readiness and post-approval continuity.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Tailored Institutional Advisory",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Practical recommendations adapted to each school or institution's infrastructure and timeline.",
  },
];

const documentChecklist = [
  { title: "NOC & Recognition", detail: "State NOC and recognition orders" },
  { title: "Society / Trust Deed", detail: "Registration and governance documents" },
  { title: "Land & Building Records", detail: "Ownership/lease and safety proofs" },
  { title: "Lab & Library Details", detail: "Equipment, books, and room specs" },
  { title: "Faculty & Staff List", detail: "Qualifications and appointment records" },
  { title: "Financial Statements", detail: "Audited accounts and reserve details" },
];

const affiliationReadinessPoints = [
  "Verify land area, building safety, fire/sanitation certificates, and NOC validity before applying",
  "Keep lab inventories, library registers, and qualified teacher records complete and up to date",
  "Maintain clear cross-referencing across online portal entries and physical inspection files",
  "Track affiliation timelines, extension/upgradation windows, and board circulars proactively",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Recognized Board Standing",
    detail: "Credible affiliation status that builds parent and student trust.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Smoother Approval Workflow",
    detail: "Organized documentation that reduces delays and rework.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Inspection & Audit Readiness",
    detail: "Facilities and records structured to meet statutory expectations.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Long-Term Academic Growth",
    detail: "A compliant foundation for secondary/senior expansion and stability.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "Affiliation Guidance",
    date: "Oct 18, 2026",
    title: "Understanding School & Board Affiliation",
    description:
      "What institutions need to know about affiliation eligibility, norms, and preparation.",
    link: "/blogs/blog4",
  },
  {
    image: blog2,
    category: "Affiliation Guidance",
    date: "Nov 08, 2026",
    title: "Preparing Affiliation Documents & Records",
    description:
      "How to organize statutory, infrastructure, and academic records for smooth filing.",
    link: "/blogs/blog5",
  },
  {
    image: blog3,
    category: "Affiliation Guidance",
    date: "Nov 28, 2026",
    title: "Inspection Readiness & Compliance Tips",
    description:
      "Practical steps for handling verification, queries, and ongoing board compliance.",
    link: "/blogs/blog6",
  },
];

function Affiliation() {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [activeStage, setActiveStage] = useState("all");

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

  const revCls = (key) => `ses-af-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-af-page">
      <Helmet>
        <html lang="en" />
        <title>
          Affiliation Guidance &amp; Board Compliance | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="End-to-end affiliation guidance for schools and educational institutions by Shreepati Educational Services. Support with CBSE and state board affiliation, documentation, NOC/compliance readiness, and inspection support."
        />
        <meta
          name="keywords"
          content="school affiliation guidance, CBSE affiliation consultancy, state board affiliation, institutional affiliation process, affiliation documentation and NOC, school inspection readiness, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Affiliation Guidance | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Structured affiliation guidance covering eligibility assessment, documentation, compliance alignment, and inspection readiness."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(affiliationSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-af-section">
        <div className="ses-af-ambient ses-af-ambient-one" aria-hidden="true" />
        <div className="ses-af-ambient ses-af-ambient-two" aria-hidden="true" />

        <div className="ses-af-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-af-banner ${revCls("top")}`}>
            <div className="ses-af-banner-left">
              <span className="ses-af-eyebrow">Service 02 · Board &amp; Regulatory Alignment</span>
              <h1 className="ses-af-heading">
                Affiliation <span>Guidance</span>
              </h1>
              <p className="ses-af-lead">
                Affiliation Guidance helps schools and educational institutions
                navigate board and statutory affiliation requirements with
                clarity. From checking eligibility and organizing required
                records to aligning facilities and preparing for inspection,
                structured planning supports smooth and timely approvals.
              </p>
            </div>

            <div className="ses-af-stats-strip">
              <div className="ses-af-stat-box">
                <strong>05</strong>
                <span>Process Stages</span>
              </div>
              <div className="ses-af-stat-box">
                <strong>06</strong>
                <span>Key Records</span>
              </div>
              <div className="ses-af-stat-box">
                <strong>03</strong>
                <span>Board Tracks</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-af-approach-card ${revCls("approach")}`}
          >
            <span className="ses-af-card-shine" aria-hidden="true" />
            <span className="ses-af-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, affiliation guidance is
              structured to keep institutions prepared at every stage. We focus
              on accurate documentation, compliance with applicable board norms,
              and clear step-by-step execution without last-minute rush.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-af-block">
            <div data-rev="h-what" className={`ses-af-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-af-eyebrow">Affiliation Roadmap</span>
                <h2 className="ses-af-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Five stages guiding institutions from initial eligibility checks
                  to approval and ongoing compliance.
                </p>
              </div>

              <div
                className="ses-af-stage-tabs"
                role="tablist"
                aria-label="Filter affiliation stages"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeStage === "all"}
                  className={activeStage === "all" ? "is-selected" : ""}
                  onClick={() => setActiveStage("all")}
                >
                  All Stages (5)
                </button>
                {steps.map((st, idx) => (
                  <button
                    key={st.key}
                    type="button"
                    role="tab"
                    aria-selected={activeStage === st.key}
                    className={activeStage === st.key ? "is-selected" : ""}
                    onClick={() => setActiveStage(st.key)}
                  >
                    0{idx + 1}. {st.title.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`ses-af-grid-2 ${
                visibleSteps.length === 1 ? "is-single" : ""
              }`}
            >
              {visibleSteps.map((step, idx) => (
                <article
                  key={step.title}
                  data-rev={`step-${step.key}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": step.color,
                    "--card-bg": step.cardBg,
                  }}
                  className={`ses-af-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-af-card-shine" aria-hidden="true" />

                  <div className="ses-af-card-head">
                    <span className="ses-af-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-af-chip">{step.tag}</span>
                  </div>

                  <div className="ses-af-card-body">
                    <div className="ses-af-icon-tile">{step.icon}</div>
                    <div className="ses-af-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-af-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Boards & Frameworks */}
          <div className="ses-af-block">
            <div data-rev="h-boards" className={`ses-af-sec-head ${revCls("h-boards")}`}>
              <div>
                <span className="ses-af-eyebrow">Board &amp; Norm Alignment</span>
                <h2 className="ses-af-sub-heading">
                  Boards &amp; Frameworks We <span>Support</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Guidance aligned with central, state, and regional affiliation
                  standards and documentation expectations.
                </p>
              </div>
            </div>

            <div
              data-rev="boards-box"
              className={`ses-af-boards-card ${revCls("boards-box")}`}
            >
              <span className="ses-af-card-shine" aria-hidden="true" />
              <div className="ses-af-boards-grid">
                {boardsList.map((board, idx) => (
                  <div
                    key={`${board.name}-${idx}`}
                    className="ses-af-board-item"
                  >
                    <img
                      src={board.src}
                      alt={`${board.name} logo for Shreepati Educational Services affiliation guidance`}
                      className="ses-af-board-logo"
                    />
                    <span>{board.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-af-block">
            <div data-rev="h-why" className={`ses-af-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-af-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-af-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Organized preparation and clear guidance designed to help
                  institutions meet affiliation norms reliably.
                </p>
              </div>
            </div>

            <div className="ses-af-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 4) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-af-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-af-card-shine" aria-hidden="true" />

                  <div className="ses-af-card-head">
                    <span className="ses-af-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-af-chip">SES Advantage</span>
                  </div>

                  <div className="ses-af-card-body">
                    <div className="ses-af-icon-tile">{item.icon}</div>
                    <div className="ses-af-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Affiliation Process */}
          <div className="ses-af-block">
            <div data-rev="h-proc" className={`ses-af-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-af-eyebrow">Workflow Overview</span>
                <h2 className="ses-af-sub-heading">
                  Our Affiliation <span>Process</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Visual overview of how affiliation planning, documentation,
                  verification, and approval stages connect.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-af-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-af-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services school and institution affiliation workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-af-block">
            <div data-rev="h-docs" className={`ses-af-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-af-eyebrow">Preparation Guide</span>
                <h2 className="ses-af-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Key records and institutional documents commonly prepared for
                  affiliation applications and verification.
                </p>
              </div>
            </div>

            <div className="ses-af-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-af-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-af-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-af-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-af-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-af-readiness-top">
                <span className="ses-af-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Affiliation &amp; Inspection Readiness Key Points</h3>
              </div>
              <ul className="ses-af-readiness-list">
                {affiliationReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Affiliation Guidance */}
          <div className="ses-af-block">
            <div data-rev="h-out" className={`ses-af-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-af-eyebrow">Institutional Impact</span>
                <h2 className="ses-af-sub-heading">
                  Outcomes of Affiliation <span>Guidance</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Key institutional advantages achieved through structured
                  affiliation planning and compliance.
                </p>
              </div>
            </div>

            <div className="ses-af-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-af-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-af-card-shine" aria-hidden="true" />
                  <div className="ses-af-icon-tile ses-af-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-af-block">
            <div data-rev="h-blogs" className={`ses-af-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-af-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-af-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-af-sec-desc">
                  Articles on board affiliation basics, document preparation,
                  and inspection readiness.
                </p>
              </div>
            </div>

            <div className="ses-af-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-af-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-af-card-shine" aria-hidden="true" />

                  <div className="ses-af-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services affiliation guidance`}
                      className="ses-af-blog-img"
                    />
                    <span className="ses-af-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-af-blog-body">
                    <div className="ses-af-blog-meta">
                      <span className="ses-af-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-af-blog-foot">
                      <a href={blog.link} className="ses-af-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-af-arrow" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .ses-af-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-af-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-af-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesAfFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-af-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-af-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesAfFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesAfPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-af-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-af-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-af-banner-left {
          max-width: 740px;
        }

        .ses-af-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-af-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-af-heading span,
        .ses-af-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-af-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-af-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-af-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-af-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-af-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-af-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-af-approach-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.34);
          border-left: 5px solid #FF6600;
          border-radius: 20px;
          padding: 22px 26px;
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          margin-bottom: 12px;
          transition: transform 0.32s ease, box-shadow 0.32s ease;
        }

        .ses-af-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-af-approach-badge {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #D32F2F;
          background: rgba(255, 255, 255, 0.78);
          padding: 4px 11px;
          border-radius: 999px;
          margin-bottom: 10px;
        }

        .ses-af-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-af-block {
          margin-top: 84px;
        }

        .ses-af-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-af-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-af-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-af-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-af-stage-tabs button {
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          background: #fff6ee;
          color: #444;
          font-family: inherit;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-af-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-af-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-af-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-af-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-af-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-af-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-af-card {
          position: relative;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 20px;
          padding: 24px 26px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          gap: 16px;
          overflow: hidden;
          transition:
            transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.36s ease,
            border-color 0.3s ease;
        }

        .ses-af-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-af-card-shine {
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

        .ses-af-card:hover .ses-af-card-shine,
        .ses-af-approach-card:hover .ses-af-card-shine,
        .ses-af-boards-card:hover .ses-af-card-shine,
        .ses-af-outcome-card:hover .ses-af-card-shine,
        .ses-af-process-card:hover .ses-af-card-shine,
        .ses-af-blog-card:hover .ses-af-card-shine {
          left: 145%;
        }

        .ses-af-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-af-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-af-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-af-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-af-icon-tile {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--accent, #FF6600), #D32F2F);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.14);
          transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-af-icon-center {
          margin: 0 auto 14px;
        }

        .ses-af-card:hover .ses-af-icon-tile,
        .ses-af-outcome-card:hover .ses-af-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-af-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-af-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-af-deliverable-pill {
          display: inline-block;
          margin-top: 12px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(255, 102, 0, 0.24);
          padding: 4px 11px;
          border-radius: 8px;
        }

        .ses-af-boards-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 20px;
          padding: 32px 26px;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          transition: transform 0.32s ease, box-shadow 0.32s ease;
        }

        .ses-af-boards-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.14);
        }

        .ses-af-boards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          align-items: center;
        }

        .ses-af-board-item {
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.22);
          border-radius: 16px;
          padding: 18px 16px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 144px;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, background 0.3s ease;
        }

        .ses-af-board-item:hover {
          transform: translateY(-5px) scale(1.03);
          background: #fff;
          box-shadow: 0 12px 24px rgba(255, 102, 0, 0.16);
        }

        .ses-af-board-logo {
          width: 124px;
          height: 76px;
          object-fit: contain;
          display: block;
          transition: transform 0.3s ease;
        }

        .ses-af-board-item:hover .ses-af-board-logo {
          transform: scale(1.06);
        }

        .ses-af-board-item span {
          font-size: 0.82rem;
          font-weight: 700;
          color: #8f2d19;
        }

        .ses-af-process-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 20px;
          padding: 24px;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          text-align: center;
          transition: transform 0.34s ease, box-shadow 0.34s ease;
        }

        .ses-af-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-af-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-af-doc-card {
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 16px;
          padding: 18px 20px;
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          border-left: 4px solid #FF6600;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          display: flex;
          align-items: center;
          gap: 14px;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .ses-af-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-af-doc-ico {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .ses-af-doc-card:hover .ses-af-doc-ico {
          transform: scale(1.08);
        }

        .ses-af-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-af-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-af-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-af-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-af-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-af-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-af-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-af-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-af-outcome-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 20px;
          padding: 24px 20px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-top: 4px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          text-align: center;
          transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.34s ease;
        }

        .ses-af-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-af-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-af-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-af-blog-card {
          position: relative;
          background: linear-gradient(160deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 20px;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.36s ease, border-color 0.3s ease;
        }

        .ses-af-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-af-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-af-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-af-blog-card:hover .ses-af-blog-img {
          transform: scale(1.08);
        }

        .ses-af-blog-cat-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 5px 12px;
          border-radius: 999px;
          animation: sesAfPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-af-blog-card:hover .ses-af-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-af-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-af-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-af-blog-date {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #9e2418;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(255, 102, 0, 0.22);
          padding: 3px 10px;
          border-radius: 999px;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .ses-af-blog-card:hover .ses-af-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-af-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-af-blog-card:hover .ses-af-blog-body h3 {
          color: #D32F2F;
        }

        .ses-af-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-af-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-af-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          padding: 8px 18px;
          border-radius: 999px;
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.14);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ses-af-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-af-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-af-link-btn:hover .ses-af-arrow {
          transform: translateX(4px);
        }

        .ses-af-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-af-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-af-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-af-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-af-section {
            padding: 84px 16px 72px;
          }

          .ses-af-grid-2,
          .ses-af-grid-3,
          .ses-af-grid-4,
          .ses-af-readiness-list,
          .ses-af-boards-grid {
            grid-template-columns: 1fr;
          }

          .ses-af-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default Affiliation;