import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Data.png";
import blog1 from "../../assets/Efficient.jpg";
import blog2 from "../../assets/Solutions.jpg";
import blog3 from "../../assets/Compilance.jpg";

import {
  FaChalkboardTeacher,
  FaLightbulb,
  FaUniversity,
  FaCheckCircle,
  FaGraduationCap,
  FaTools,
  FaCertificate,
  FaFileAlt,
  FaDatabase,
  FaArrowRight,
  FaCalendarAlt,
  FaClipboardCheck,
} from "react-icons/fa";

const dataManagementServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Institutional Data & Document Management Solutions",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Institutional record digitization, document storage and retrieval setup, compliance record organization, data backup and security planning, and custom reporting",
};

const steps = [
  {
    key: "digitization",
    icon: <FaDatabase size={24} />,
    title: "Data Organization & Digitization",
    tag: "Stage 01 · Digitization",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Structure physical and scattered records into organized digital formats for clearer access and long-term preservation.",
    deliverable: "Standardized Digital Archive",
  },
  {
    key: "retrieval",
    icon: <FaFileAlt size={24} />,
    title: "Document Storage & Retrieval Systems",
    tag: "Stage 02 · Retrieval",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Set up structured indexing and storage workflows to locate academic, administrative, and financial files quickly.",
    deliverable: "Folder & Indexing Structure",
  },
  {
    key: "compliance",
    icon: <FaUniversity size={24} />,
    title: "Compliance Management",
    tag: "Stage 03 · Compliance",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Align record keeping, retention schedules, and audit files with regulatory and institutional review needs.",
    deliverable: "Audit & Retention Matrix",
  },
  {
    key: "backup-security",
    icon: <FaLightbulb size={24} />,
    title: "Backup & Security Solutions",
    tag: "Stage 04 · Protection",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Establish backup routines, access controls, and recovery steps to protect sensitive institutional records.",
    deliverable: "Backup & Access Safeguards",
  },
  {
    key: "reporting",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Custom Reporting & Analytics",
    tag: "Stage 05 · Insights",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Organize structured summaries and reports from institutional records to support clear administrative planning.",
    deliverable: "Structured Summary Reports",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Expert Data Management Guidance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Practical guidance on structuring records across academic, office, and compliance workflows.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Solutions",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Support from initial file audit and digitization planning through retrieval rules and backup checks.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Secure & Compliant Systems",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Focus on role-appropriate access, consistent naming, and audit-ready record organization.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Customizable Solutions",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Adapted to each institution's departments, file volume, and existing office practices.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Efficiency & Transparency",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Less time searching for files, fewer duplicate records, and clearer accountability across teams.",
  },
];

const documentChecklist = [
  { title: "Security Policy", detail: "Guidelines for protecting sensitive files and access" },
  { title: "Digital Index", detail: "Searchable directory or catalog of digitized records" },
  { title: "Retention Rules", detail: "Clear timelines for keeping, archiving, or retiring files" },
  { title: "Access Logs", detail: "Tracking records for restricted or sensitive documents" },
  { title: "Backup Logs", detail: "Verification dates and status of local or cloud backups" },
  { title: "Recovery Plan", detail: "Step-by-step restoration procedure after data loss" },
];

const dataGovernancePoints = [
  "Use consistent naming conventions, academic year tags, and department folders across digital files",
  "Separate routine operational files from restricted student, staff, or financial records",
  "Verify backup integrity periodically and test restoration steps rather than assuming backups succeed",
  "Assign clear owners for updating master registers before inspections, audits, and reporting cycles",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Organized & Accessible Data",
    detail: "Faster retrieval across academic and office files.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Regulatory Compliance",
    detail: "Clearer audit trails and structured retention logs.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Operational Efficiency",
    detail: "Less manual rework and smoother staff handoffs.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Data Security & Reliability",
    detail: "Safer records backed by backups and recovery plans.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "Data Management",
    date: "Nov 14, 2026",
    title: "Efficient Record Management",
    description:
      "How structured record systems keep academic and administrative data organized.",
    link: "/blogs/blog28",
  },
  {
    image: blog2,
    category: "Data Management",
    date: "Nov 30, 2026",
    title: "Digital Solutions for Schools & Colleges",
    description:
      "Practical ways institutions store, index, and retrieve records reliably.",
    link: "/blogs/blog29",
  },
  {
    image: blog3,
    category: "Data Management",
    date: "Dec 05, 2026",
    title: "Compliance, Organization & Operations",
    description:
      "Balancing audit readiness and data protection with everyday campus workflows.",
    link: "/blogs/blog30",
  },
];

function DataManagement() {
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

  const revCls = (key) => `ses-dm-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-dm-page">
      <Helmet>
        <html lang="en" />
        <title>
          Data &amp; Document Management Solutions | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Data and document management solutions for educational institutions by Shreepati Educational Services. Support with record digitization, indexing and retrieval, compliance tracking, backup and security, and reporting."
        />
        <meta
          name="keywords"
          content="data and document management for colleges, institutional record digitization, document storage and retrieval systems, compliance and backup planning, Data Entry , Library Management , Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Data & Document Management | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Structured record digitization, retrieval workflows, compliance documentation, backup planning, and reporting for institutions."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(dataManagementServiceSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-dm-section">
        <div className="ses-dm-ambient ses-dm-ambient-one" aria-hidden="true" />
        <div className="ses-dm-ambient ses-dm-ambient-two" aria-hidden="true" />

        <div className="ses-dm-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-dm-banner ${revCls("top")}`}>
            <div className="ses-dm-banner-left">
              <span className="ses-dm-eyebrow">Service 10 · Records, Compliance &amp; Systems</span>
              <h1 className="ses-dm-heading">
                Data &amp; Document <span>Management</span>
              </h1>
              <p className="ses-dm-lead">
                Managing data and documents reliably is essential for schools,
                colleges, and educational institutions. Structured systems
                support accurate records, quick file retrieval, regulatory
                readiness, and smooth day-to-day operations.
              </p>
            </div>

            <div className="ses-dm-stats-strip">
              <div className="ses-dm-stat-box">
                <strong>05</strong>
                <span>Solution Stages</span>
              </div>
              <div className="ses-dm-stat-box">
                <strong>06</strong>
                <span>Core Controls</span>
              </div>
              <div className="ses-dm-stat-box">
                <strong>05</strong>
                <span>SES Strengths</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-dm-approach-card ${revCls("approach")}`}
          >
            <span className="ses-dm-card-shine" aria-hidden="true" />
            <span className="ses-dm-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we help institutions organize
              and protect academic, administrative, and compliance records. From
              digitization and indexing to backup routines and reporting, our
              approach keeps information structured and accessible.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-dm-block">
            <div data-rev="h-what" className={`ses-dm-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-dm-eyebrow">Implementation Roadmap</span>
                <h2 className="ses-dm-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-dm-sec-desc">
                  Five stages covering digitization, retrieval systems,
                  compliance tracking, backups, and reporting.
                </p>
              </div>

              <div
                className="ses-dm-stage-tabs"
                role="tablist"
                aria-label="Filter data and document management stages"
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
              className={`ses-dm-grid-2 ${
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
                  className={`ses-dm-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-dm-card-shine" aria-hidden="true" />

                  <div className="ses-dm-card-head">
                    <span className="ses-dm-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-dm-chip">{step.tag}</span>
                  </div>

                  <div className="ses-dm-card-body">
                    <div className="ses-dm-icon-tile">{step.icon}</div>
                    <div className="ses-dm-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-dm-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-dm-block">
            <div data-rev="h-why" className={`ses-dm-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-dm-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-dm-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-dm-sec-desc">
                  Tailored file structures, reliable safeguards, and practical
                  workflow support.
                </p>
              </div>
            </div>

            <div className="ses-dm-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-dm-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-dm-card-shine" aria-hidden="true" />

                  <div className="ses-dm-card-head">
                    <span className="ses-dm-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-dm-chip">SES Advantage</span>
                  </div>

                  <div className="ses-dm-card-body">
                    <div className="ses-dm-icon-tile">{item.icon}</div>
                    <div className="ses-dm-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Data & Document Process */}
          <div className="ses-dm-block">
            <div data-rev="h-proc" className={`ses-dm-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-dm-eyebrow">Workflow Overview</span>
                <h2 className="ses-dm-sub-heading">
                  Our Data &amp; Document <span>Process</span>
                </h2>
                <p className="ses-dm-sec-desc">
                  Visual overview of how record digitization, indexing,
                  compliance checks, and backups work together.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-dm-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-dm-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services data and document management workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-dm-block">
            <div data-rev="h-docs" className={`ses-dm-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-dm-eyebrow">Governance Checklist</span>
                <h2 className="ses-dm-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-dm-sec-desc">
                  Core policies, indexes, logs, and recovery records that keep
                  institutional data dependable.
                </p>
              </div>
            </div>

            <div className="ses-dm-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-dm-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-dm-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-dm-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Governance Box */}
            <div
              data-rev="governance-box"
              className={`ses-dm-readiness-card ${revCls("governance-box")}`}
            >
              <div className="ses-dm-readiness-top">
                <span className="ses-dm-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Data &amp; Record Management Key Points</h3>
              </div>
              <ul className="ses-dm-readiness-list">
                {dataGovernancePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Data Management */}
          <div className="ses-dm-block">
            <div data-rev="h-out" className={`ses-dm-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-dm-eyebrow">Operational Impact</span>
                <h2 className="ses-dm-sub-heading">
                  Outcomes of Data <span>Management</span>
                </h2>
                <p className="ses-dm-sec-desc">
                  Key improvements institutions gain from structured data and
                  document workflows.
                </p>
              </div>
            </div>

            <div className="ses-dm-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-dm-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-dm-card-shine" aria-hidden="true" />
                  <div className="ses-dm-icon-tile ses-dm-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-dm-block">
            <div data-rev="h-blogs" className={`ses-dm-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-dm-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-dm-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-dm-sec-desc">
                  Guides on record organization, digital systems, and compliance
                  workflows.
                </p>
              </div>
            </div>

            <div className="ses-dm-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-dm-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-dm-card-shine" aria-hidden="true" />

                  <div className="ses-dm-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services data management guide`}
                      className="ses-dm-blog-img"
                    />
                    <span className="ses-dm-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-dm-blog-body">
                    <div className="ses-dm-blog-meta">
                      <span className="ses-dm-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-dm-blog-foot">
                      <a href={blog.link} className="ses-dm-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-dm-arrow" />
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
        .ses-dm-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-dm-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-dm-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesDmFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-dm-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-dm-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesDmFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesDmPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-dm-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-dm-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-dm-banner-left {
          max-width: 740px;
        }

        .ses-dm-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-dm-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-dm-heading span,
        .ses-dm-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-dm-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-dm-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-dm-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-dm-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-dm-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-dm-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-dm-approach-card {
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

        .ses-dm-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-dm-approach-badge {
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

        .ses-dm-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-dm-block {
          margin-top: 84px;
        }

        .ses-dm-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-dm-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-dm-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-dm-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-dm-stage-tabs button {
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

        .ses-dm-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-dm-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-dm-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-dm-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-dm-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-dm-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-dm-card {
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

        .ses-dm-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-dm-card-shine {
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

        .ses-dm-card:hover .ses-dm-card-shine,
        .ses-dm-approach-card:hover .ses-dm-card-shine,
        .ses-dm-outcome-card:hover .ses-dm-card-shine,
        .ses-dm-process-card:hover .ses-dm-card-shine,
        .ses-dm-blog-card:hover .ses-dm-card-shine {
          left: 145%;
        }

        .ses-dm-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-dm-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-dm-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-dm-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-dm-icon-tile {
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

        .ses-dm-icon-center {
          margin: 0 auto 14px;
        }

        .ses-dm-card:hover .ses-dm-icon-tile,
        .ses-dm-outcome-card:hover .ses-dm-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-dm-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-dm-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-dm-deliverable-pill {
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

        .ses-dm-process-card {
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

        .ses-dm-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-dm-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-dm-doc-card {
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

        .ses-dm-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-dm-doc-ico {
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

        .ses-dm-doc-card:hover .ses-dm-doc-ico {
          transform: scale(1.08);
        }

        .ses-dm-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-dm-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-dm-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-dm-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-dm-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-dm-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-dm-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-dm-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-dm-outcome-card {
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

        .ses-dm-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-dm-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-dm-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-dm-blog-card {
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

        .ses-dm-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-dm-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-dm-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-dm-blog-card:hover .ses-dm-blog-img {
          transform: scale(1.08);
        }

        .ses-dm-blog-cat-badge {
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
          animation: sesDmPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-dm-blog-card:hover .ses-dm-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-dm-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-dm-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-dm-blog-date {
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

        .ses-dm-blog-card:hover .ses-dm-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-dm-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-dm-blog-card:hover .ses-dm-blog-body h3 {
          color: #D32F2F;
        }

        .ses-dm-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-dm-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-dm-link-btn {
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

        .ses-dm-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-dm-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-dm-link-btn:hover .ses-dm-arrow {
          transform: translateX(4px);
        }

        .ses-dm-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-dm-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-dm-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-dm-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-dm-section {
            padding: 84px 16px 72px;
          }

          .ses-dm-grid-2,
          .ses-dm-grid-3,
          .ses-dm-grid-4,
          .ses-dm-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-dm-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default DataManagement;