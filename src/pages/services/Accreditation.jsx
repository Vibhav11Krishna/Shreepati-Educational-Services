import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Accreditation.png";
import naacLogo from "../../assets/Nacc.png";
import ugcLogo from "../../assets/Nabh.png";
import aicteLogo from "../../assets/Nba.jpg";
import cbseLogo from "../../assets/Board.jpg";
import stateBoardLogo from "../../assets/Nirf.jpg";
import blog1 from "../../assets/Assistance.jpg";
import blog2 from "../../assets/Preparation.jpg";
import blog3 from "../../assets/Benefits.jpg";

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

const accreditationServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Institutional Accreditation & Quality Assurance Assistance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Accreditation readiness and standards assessment, SSR and AQAR documentation preparation, gap analysis and compliance support, accrediting authority coordination, and renewal assistance",
};

const steps = [
  {
    key: "assessment",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Eligibility & Standards Assessment",
    tag: "Stage 01 · Readiness",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Review institutional readiness across infrastructure, faculty qualifications, governance, and academic processes.",
    deliverable: "Readiness & Criterion Audit",
  },
  {
    key: "documentation",
    icon: <FaFileAlt size={24} />,
    title: "Documentation & Evidence Preparation",
    tag: "Stage 02 · Evidence",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Organize reports, data tables, and supporting evidence required by accrediting and quality frameworks.",
    deliverable: "Structured Evidence File",
  },
  {
    key: "gap-analysis",
    icon: <FaLightbulb size={24} />,
    title: "Gap Analysis & Compliance Support",
    tag: "Stage 03 · Alignment",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Identify documentation or operational gaps early and guide practical improvements before submission.",
    deliverable: "Gap Closure Action Plan",
  },
  {
    key: "liaison",
    icon: <FaUniversity size={24} />,
    title: "Liaison with Accrediting Bodies",
    tag: "Stage 04 · Coordination",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Support coordination during clarification cycles, data verification, and peer-team or inspection visits.",
    deliverable: "Inspection & Query Readiness",
  },
  {
    key: "renewal",
    icon: <FaCertificate size={24} />,
    title: "Follow-up & Renewal Assistance",
    tag: "Stage 05 · Continuity",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Help institutions maintain ongoing quality records and prepare timely periodic renewals.",
    deliverable: "Annual & Renewal Tracker",
  },
];

const accreditationFrameworks = [
  {
    name: "NAAC",
    label: "Assessment & Accreditation",
    logo: naacLogo,
    alt: "NAAC assessment and accreditation emblem",
  },
  {
    name: "NABH",
    label: "Healthcare & Hospital Standards",
    logo: ugcLogo,
    alt: "NABH quality standards emblem",
  },
  {
    name: "NBA",
    label: "Program & Technical Accreditation",
    logo: aicteLogo,
    alt: "NBA program accreditation emblem",
  },
  {
    name: "Board & Affiliation",
    label: "School & Academic Standards",
    logo: cbseLogo,
    alt: "School board and academic standards emblem",
  },
  {
    name: "NIRF & Ranking",
    label: "Institutional Data & Metrics",
    logo: stateBoardLogo,
    alt: "NIRF institutional ranking and data emblem",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Expert Accreditation Guidance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Structured guidance helping institutions align records and workflows with recognized quality standards.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Step-by-Step Support",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "End-to-end assistance from initial readiness review through submission, queries, and follow-ups.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Trusted Network",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Familiarity with institutional reporting formats, academic boards, and quality review expectations.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Compliance & Quality Assurance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Careful verification of data and evidence to reduce avoidable omissions or resubmission delays.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Sustainable Institutional Growth",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Clearer internal documentation supports long-term academic credibility and institutional planning.",
  },
];

const documentChecklist = [
  { title: "SSR Report", detail: "Self-study report data and criterion summaries" },
  { title: "AQAR Files", detail: "Annual quality assurance records and reports" },
  { title: "Research List", detail: "Faculty publications, books, and academic output" },
  { title: "Progression Data", detail: "Student placement, higher study, and outcome logs" },
  { title: "ICT Proofs", detail: "Records of digital classrooms, labs, and campus tools" },
  { title: "Feedback Logs", detail: "Structured feedback from students, faculty, and alumni" },
];

const inspectionReadinessPoints = [
  "Keep metric figures consistent across institutional profile data, self-study reports, and annexures",
  "Map every claim or metric to dated supporting files, attendance/event logs, or official approvals",
  "Assign clear department owners for academic, research, infrastructure, and student progression records",
  "Maintain a rolling calendar for annual quality updates and upcoming renewal cycles",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Recognized Quality Institution",
    detail: "Clear alignment with formal quality benchmarks.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Enhanced Credibility",
    detail: "Stronger trust among students, faculty, and partners.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Operational Excellence",
    detail: "Better-organized academic and administrative records.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Sustainable Growth & Expansion",
    detail: "A repeatable quality habit for future milestones.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "Accreditation",
    date: "Nov 11, 2026",
    title: "Importance of Accreditation",
    description:
      "Why quality accreditation matters for institutional credibility and academic standards.",
    link: "/blogs/blog25",
  },
  {
    image: blog2,
    category: "Accreditation",
    date: "Nov 29, 2026",
    title: "Preparing for Accreditation",
    description:
      "How organized documentation and gap checks help institutions prepare for review.",
    link: "/blogs/blog26",
  },
  {
    image: blog3,
    category: "Accreditation",
    date: "Dec 05, 2026",
    title: "Benefits of Accreditation",
    description:
      "How sustained quality practices support institutional trust and long-term growth.",
    link: "/blogs/blog27",
  },
];

function Accreditation() {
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

  const revCls = (key) => `ses-ac-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-ac-page">
      <Helmet>
        <html lang="en" />
        <title>
          Accreditation Assistance &amp; Quality Assurance | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Accreditation readiness assessment, SSR and AQAR documentation preparation, gap analysis, and renewal assistance by Shreepati Educational Services for schools, colleges, and institutions."
        />
        <meta
          name="keywords"
          content="accreditation assistance for colleges, NAAC and NBA documentation support, SSR and AQAR preparation, institutional quality assurance, accreditation gap analysis, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Accreditation Assistance | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Step-by-step support for accreditation readiness, documentation, gap analysis, inspection coordination, and renewals."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(accreditationServiceSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-ac-section">
        <div className="ses-ac-ambient ses-ac-ambient-one" aria-hidden="true" />
        <div className="ses-ac-ambient ses-ac-ambient-two" aria-hidden="true" />

        <div className="ses-ac-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-ac-banner ${revCls("top")}`}>
            <div className="ses-ac-banner-left">
              <span className="ses-ac-eyebrow">Service 09 · Quality &amp; Accreditation</span>
              <h1 className="ses-ac-heading">
                Accreditation <span>Assistance</span>
              </h1>
              <p className="ses-ac-lead">
                Accreditation reflects structured quality across academics,
                infrastructure, faculty support, and institutional governance.
                Schools, colleges, and academic institutions often need
                organized evidence and clear workflows to prepare for quality
                reviews and periodic renewals.
              </p>
            </div>

            <div className="ses-ac-stats-strip">
              <div className="ses-ac-stat-box">
                <strong>05</strong>
                <span>Process Stages</span>
              </div>
              <div className="ses-ac-stat-box">
                <strong>06</strong>
                <span>Evidence Records</span>
              </div>
              <div className="ses-ac-stat-box">
                <strong>05</strong>
                <span>SES Strengths</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-ac-approach-card ${revCls("approach")}`}
          >
            <span className="ses-ac-card-shine" aria-hidden="true" />
            <span className="ses-ac-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we help institutions prepare
              for accreditation and quality assessments through structured
              guidance. Our team assists with readiness reviews, documentation,
              gap analysis, inspection coordination, and ongoing renewal
              tracking.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-ac-block">
            <div data-rev="h-what" className={`ses-ac-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-ac-eyebrow">Accreditation Roadmap</span>
                <h2 className="ses-ac-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Five stages covering readiness checks, evidence preparation,
                  gap closure, review coordination, and renewals.
                </p>
              </div>

              <div
                className="ses-ac-stage-tabs"
                role="tablist"
                aria-label="Filter accreditation assistance stages"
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
              className={`ses-ac-grid-2 ${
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
                  className={`ses-ac-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-ac-card-shine" aria-hidden="true" />

                  <div className="ses-ac-card-head">
                    <span className="ses-ac-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-ac-chip">{step.tag}</span>
                  </div>

                  <div className="ses-ac-card-body">
                    <div className="ses-ac-icon-tile">{step.icon}</div>
                    <div className="ses-ac-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-ac-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Accreditation & Quality Frameworks */}
          <div className="ses-ac-block">
            <div data-rev="h-boards" className={`ses-ac-sec-head ${revCls("h-boards")}`}>
              <div>
                <span className="ses-ac-eyebrow">Standards &amp; Frameworks</span>
                <h2 className="ses-ac-sub-heading">
                  Accreditation We <span>Support</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Key quality, accreditation, and reporting frameworks
                  supported across documentation preparation.
                </p>
              </div>
            </div>

            <div
              data-rev="boards-grid"
              className={`ses-ac-boards-card ${revCls("boards-grid")}`}
            >
              <span className="ses-ac-card-shine" aria-hidden="true" />
              <div className="ses-ac-boards-row">
                {accreditationFrameworks.map((item) => (
                  <div key={item.name} className="ses-ac-board-item">
                    <img
                      src={item.logo}
                      alt={item.alt}
                      className="ses-ac-board-logo"
                    />
                    <strong>{item.name}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-ac-block">
            <div data-rev="h-why" className={`ses-ac-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-ac-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-ac-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Practical documentation structure, steady follow-up, and
                  clear quality planning.
                </p>
              </div>
            </div>

            <div className="ses-ac-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-ac-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-ac-card-shine" aria-hidden="true" />

                  <div className="ses-ac-card-head">
                    <span className="ses-ac-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-ac-chip">SES Advantage</span>
                  </div>

                  <div className="ses-ac-card-body">
                    <div className="ses-ac-icon-tile">{item.icon}</div>
                    <div className="ses-ac-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Accreditation Assistance Process */}
          <div className="ses-ac-block">
            <div data-rev="h-proc" className={`ses-ac-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-ac-eyebrow">Workflow Overview</span>
                <h2 className="ses-ac-sub-heading">
                  Our Accreditation Assistance <span>Process</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Visual overview of how readiness reviews, evidence files,
                  compliance checks, and renewals connect.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-ac-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-ac-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services accreditation assistance and quality review workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-ac-block">
            <div data-rev="h-docs" className={`ses-ac-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-ac-eyebrow">Preparation Guide</span>
                <h2 className="ses-ac-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Key reports, outcome records, and supporting evidence prepared
                  for accreditation cycles.
                </p>
              </div>
            </div>

            <div className="ses-ac-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-ac-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-ac-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-ac-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-ac-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-ac-readiness-top">
                <span className="ses-ac-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Accreditation Evidence &amp; Review Key Points</h3>
              </div>
              <ul className="ses-ac-readiness-list">
                {inspectionReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Accreditation Assistance */}
          <div className="ses-ac-block">
            <div data-rev="h-out" className={`ses-ac-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-ac-eyebrow">Institutional Impact</span>
                <h2 className="ses-ac-sub-heading">
                  Outcomes of Accreditation <span>Assistance</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Key benefits institutions build through organized quality and
                  accreditation preparation.
                </p>
              </div>
            </div>

            <div className="ses-ac-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-ac-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-ac-card-shine" aria-hidden="true" />
                  <div className="ses-ac-icon-tile ses-ac-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-ac-block">
            <div data-rev="h-blogs" className={`ses-ac-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-ac-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-ac-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-ac-sec-desc">
                  Articles on accreditation value, inspection readiness, and
                  institutional quality growth.
                </p>
              </div>
            </div>

            <div className="ses-ac-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-ac-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-ac-card-shine" aria-hidden="true" />

                  <div className="ses-ac-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services accreditation guide`}
                      className="ses-ac-blog-img"
                    />
                    <span className="ses-ac-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-ac-blog-body">
                    <div className="ses-ac-blog-meta">
                      <span className="ses-ac-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-ac-blog-foot">
                      <a href={blog.link} className="ses-ac-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-ac-arrow" />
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
        .ses-ac-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-ac-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-ac-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesAcFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-ac-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-ac-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesAcFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesAcPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-ac-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-ac-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-ac-banner-left {
          max-width: 740px;
        }

        .ses-ac-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-ac-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-ac-heading span,
        .ses-ac-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-ac-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-ac-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-ac-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-ac-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-ac-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-ac-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-ac-approach-card {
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

        .ses-ac-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-ac-approach-badge {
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

        .ses-ac-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-ac-block {
          margin-top: 84px;
        }

        .ses-ac-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-ac-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-ac-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-ac-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-ac-stage-tabs button {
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

        .ses-ac-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-ac-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-ac-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-ac-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-ac-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-ac-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-ac-card {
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

        .ses-ac-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-ac-card-shine {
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

        .ses-ac-card:hover .ses-ac-card-shine,
        .ses-ac-approach-card:hover .ses-ac-card-shine,
        .ses-ac-boards-card:hover .ses-ac-card-shine,
        .ses-ac-outcome-card:hover .ses-ac-card-shine,
        .ses-ac-process-card:hover .ses-ac-card-shine,
        .ses-ac-blog-card:hover .ses-ac-card-shine {
          left: 145%;
        }

        .ses-ac-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-ac-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-ac-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-ac-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-ac-icon-tile {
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

        .ses-ac-icon-center {
          margin: 0 auto 14px;
        }

        .ses-ac-card:hover .ses-ac-icon-tile,
        .ses-ac-outcome-card:hover .ses-ac-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-ac-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ac-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-ac-deliverable-pill {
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

        .ses-ac-boards-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 20px;
          padding: 28px 24px;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-top: 4px solid #FF6600;
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          transition: transform 0.34s ease, box-shadow 0.34s ease;
        }

        .ses-ac-boards-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-ac-boards-row {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
          align-items: center;
        }

        .ses-ac-board-item {
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.22);
          border-radius: 16px;
          padding: 18px 14px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
        }

        .ses-ac-board-item:hover {
          background: #fff;
          transform: translateY(-4px);
          box-shadow: 0 12px 22px rgba(255, 102, 0, 0.14);
        }

        .ses-ac-board-logo {
          width: 112px;
          height: 64px;
          object-fit: contain;
          display: block;
          transition: transform 0.3s ease;
        }

        .ses-ac-board-item:hover .ses-ac-board-logo {
          transform: scale(1.06);
        }

        .ses-ac-board-item strong {
          font-size: 0.96rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ac-board-item span {
          font-size: 0.78rem;
          color: #555;
          line-height: 1.4;
        }

        .ses-ac-process-card {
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

        .ses-ac-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-ac-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-ac-doc-card {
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

        .ses-ac-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-ac-doc-ico {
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

        .ses-ac-doc-card:hover .ses-ac-doc-ico {
          transform: scale(1.08);
        }

        .ses-ac-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ac-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-ac-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-ac-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-ac-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-ac-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-ac-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ac-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-ac-outcome-card {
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

        .ses-ac-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-ac-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-ac-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-ac-blog-card {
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

        .ses-ac-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-ac-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-ac-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ac-blog-card:hover .ses-ac-blog-img {
          transform: scale(1.08);
        }

        .ses-ac-blog-cat-badge {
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
          animation: sesAcPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-ac-blog-card:hover .ses-ac-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-ac-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-ac-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-ac-blog-date {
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

        .ses-ac-blog-card:hover .ses-ac-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-ac-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-ac-blog-card:hover .ses-ac-blog-body h3 {
          color: #D32F2F;
        }

        .ses-ac-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-ac-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-ac-link-btn {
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

        .ses-ac-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-ac-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-ac-link-btn:hover .ses-ac-arrow {
          transform: translateX(4px);
        }

        .ses-ac-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ac-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-ac-boards-row {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .ses-ac-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-ac-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-ac-section {
            padding: 84px 16px 72px;
          }

          .ses-ac-boards-row,
          .ses-ac-grid-2,
          .ses-ac-grid-3,
          .ses-ac-grid-4,
          .ses-ac-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-ac-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default Accreditation;