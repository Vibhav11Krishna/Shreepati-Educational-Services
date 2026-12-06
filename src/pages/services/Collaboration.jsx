import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Collaboration.png";
import blog1 from "../../assets/Academic.jpg";
import blog2 from "../../assets/Steps.jpg";
import blog3 from "../../assets/Regulatory.jpg";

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
  FaHandshake,
  FaClipboardCheck,
  FaCalendarAlt,
} from "react-icons/fa";

const collaborationSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Institutional Collaboration & Partnership Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Academic collaboration guidance, industry tie-ups, MoU documentation, and regulatory alignment for educational institutions",
};

const steps = [
  {
    key: "feasibility",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Feasibility Study",
    tag: "Stage 01 · Discovery",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "We evaluate institutional readiness, map academic and industry alignment, assess operational risks, and shortlist suitable partner institutions or organizations.",
    deliverable: "Partner Alignment & Risk Assessment Brief",
  },
  {
    key: "documentation",
    icon: <FaLightbulb size={24} />,
    title: "Documentation",
    tag: "Stage 02 · Structuring",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "We draft clear Letters of Intent, Memoranda of Understanding (MoUs), governance terms, IP ownership clauses, and resource-sharing schedules.",
    deliverable: "Structured MoU & Scope Schedules",
  },
  {
    key: "regulatory",
    icon: <FaUniversity size={24} />,
    title: "Regulatory Approvals",
    tag: "Stage 03 · Compliance",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "We align partnership structures with statutory guidelines from universities, boards, and regulatory bodies so agreements remain audit- and inspection-ready.",
    deliverable: "Compliance & Governance Alignment Check",
  },
  {
    key: "implementation",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Implementation Support",
    tag: "Stage 04 · Rollout",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "We help launch joint initiatives, define responsibilities for faculty and coordinators, and set up review milestones for sustained partnership outcomes.",
    deliverable: "Rollout Plan & Review Cadence",
  },
];

const partnershipModels = [
  {
    icon: <FaUniversity size={22} />,
    title: "University & Academic Alliances",
    tag: "Academic Scope",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Faculty exchange, joint research workshops, curriculum enrichment, visiting lectures, and academic twinning or credit-transfer frameworks.",
  },
  {
    icon: <FaTools size={22} />,
    title: "Industry & Skill Partnerships",
    tag: "Career & Lab Scope",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Co-developed training labs, live capstone projects, structured internships, industry mentorship, and employability readiness programs.",
  },
  {
    icon: <FaHandshake size={22} />,
    title: "Inter-Institutional Networks",
    tag: "Resource Sharing",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Shared library or lab access, joint seminars, regional academic consortia, and best-practice benchmarking across campuses.",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Experienced Team",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Our advisors bring practical experience structuring academic and institutional collaborations from initial scoping through execution.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Regulatory Knowledge",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "We structure partnerships with attention to academic governance, statutory norms, and clear institutional accountability.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Support",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "From partner evaluation and MoU drafting to launch planning and periodic review, SES supports every stage.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Trusted Network",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Strong connections across universities, educational boards, training bodies, and industry stakeholders.",
  },
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Enhanced Institutional Credibility",
    detail: "Stronger standing with students, parents, and academic bodies.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Improved Student Exposure",
    detail: "Access to practical projects, workshops, and industry pathways.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Academic & Industry Integration",
    detail: "Bridging classroom learning with real-world skills and tools.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Sustainable Institutional Growth",
    detail: "Repeatable, well-documented partnerships built to last.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const documentChecklist = [
  { title: "Letter of Intent", detail: "Formal interest to partner" },
  { title: "Draft MoU", detail: "Framework of shared goals" },
  { title: "IP Policy", detail: "Ownership rules for co-creations" },
  { title: "Inst. Profile", detail: "Overview of campus and faculty" },
  { title: "Resource Map", detail: "List of shared labs/libraries" },
  { title: "Financial Sheet", detail: "Funding and revenue split details" },
];

const complianceChecks = [
  "Clear alignment with institutional mission, academic calendar, and statutory rules",
  "Defined tenure, renewal terms, and exit or termination clauses in every agreement",
  "Transparent role allocation between academic leadership, faculty leads, and partners",
  "Proper record-keeping of approvals, deliverables, and periodic activity reports",
];

const blogs = [
  {
    image: blog1,
    category: "Collaboration Guidance",
    date: "Oct 14, 2026",
    title: "Benefits of Academic Collaborations",
    description:
      "How partnerships with universities and industry enhance learning and credibility.",
    link: "/blogs/blog1",
  },
  {
    image: blog2,
    category: "Collaboration Guidance",
    date: "Nov 02, 2026",
    title: "Steps to build successful collaborations",
    description:
      "Key steps institutions must take for effective, growing and long lasting partnership.",
    link: "/blogs/blog2",
  },
  {
    image: blog3,
    category: "Collaboration Guidance",
    date: "Nov 24, 2026",
    title: "Regulatory Compliance in Collaborations",
    description:
      "Real Examples of SES guided and suggested collaborations that created impact.",
    link: "/blogs/blog3",
  },
];

function Collaboration() {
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

  const revCls = (key) => `ses-cg-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((s) => s.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-cg-page">
      <Helmet>
        <html lang="en" />
        <title>
          Collaboration Guidance &amp; Academic Partnerships | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Structured collaboration guidance for schools, colleges, and institutions by Shreepati Educational Services. Build academic and industry partnerships, MoUs, compliance readiness, and student exposure."
        />
        <meta
          name="keywords"
          content="educational collaboration guidance, academic partnerships, college industry tie-ups, institutional MoU guidance, education consultancy collaboration, student exposure and training tie-ups, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Collaboration Guidance | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="End-to-end support for educational collaborations, partner alignment, MoU documentation, and compliant execution."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(collaborationSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-cg-section">
        <div className="ses-cg-ambient ses-cg-ambient-one" aria-hidden="true" />
        <div className="ses-cg-ambient ses-cg-ambient-two" aria-hidden="true" />

        <div className="ses-cg-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-cg-banner ${revCls("top")}`}>
            <div className="ses-cg-banner-left">
              <span className="ses-cg-eyebrow">Service 01 · Institutional Growth</span>
              <h1 className="ses-cg-heading">
                Collaboration <span>Guidance</span>
              </h1>
              <p className="ses-cg-lead">
                Collaboration Guidance focuses on helping educational institutions
                build meaningful academic and industry partnerships that support
                growth and quality improvement. It involves identifying the right
                collaborators, aligning institutional goals, and creating
                structured partnerships that benefit students, faculty, and
                institutions alike.
              </p>
            </div>

            <div className="ses-cg-stats-strip">
              <div className="ses-cg-stat-box">
                <strong>04</strong>
                <span>Process Stages</span>
              </div>
              <div className="ses-cg-stat-box">
                <strong>06</strong>
                <span>Key Documents</span>
              </div>
              <div className="ses-cg-stat-box">
                <strong>03</strong>
                <span>Partner Tracks</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-cg-approach-card ${revCls("approach")}`}
          >
            <span className="ses-cg-card-shine" aria-hidden="true" />
            <span className="ses-cg-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, collaboration guidance is
              delivered through a planned and compliant approach. We ensure that
              every partnership is practical, transparent, and aligned with
              long-term institutional objectives.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-cg-block">
            <div data-rev="h-what" className={`ses-cg-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-cg-eyebrow">Execution Roadmap</span>
                <h2 className="ses-cg-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Four structured stages that take an institution from partner
                  selection to active program execution.
                </p>
              </div>

              <div
                className="ses-cg-stage-tabs"
                role="tablist"
                aria-label="Filter execution stages"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeStage === "all"}
                  className={activeStage === "all" ? "is-selected" : ""}
                  onClick={() => setActiveStage("all")}
                >
                  All Stages (4)
                </button>
                {steps.map((st, i) => (
                  <button
                    key={st.key}
                    type="button"
                    role="tab"
                    aria-selected={activeStage === st.key}
                    className={activeStage === st.key ? "is-selected" : ""}
                    onClick={() => setActiveStage(st.key)}
                  >
                    0{i + 1}. {st.title.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`ses-cg-grid-2 ${
                visibleSteps.length === 1 ? "is-single" : ""
              }`}
            >
              {visibleSteps.map((step, idx) => (
                <article
                  key={step.title}
                  data-rev={`step-${step.key}`}
                  style={{
                    transitionDelay: `${(idx % 4) * 75}ms`,
                    "--accent": step.color,
                    "--card-bg": step.cardBg,
                  }}
                  className={`ses-cg-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-cg-card-shine" aria-hidden="true" />

                  <div className="ses-cg-card-head">
                    <span className="ses-cg-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-cg-chip">{step.tag}</span>
                  </div>

                  <div className="ses-cg-card-body">
                    <div className="ses-cg-icon-tile">{step.icon}</div>
                    <div className="ses-cg-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-cg-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Common Collaboration Tracks */}
          <div className="ses-cg-block">
            <div data-rev="h-tracks" className={`ses-cg-sec-head ${revCls("h-tracks")}`}>
              <div>
                <span className="ses-cg-eyebrow">Partnership Scope</span>
                <h2 className="ses-cg-sub-heading">
                  Common Collaboration <span>Models</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Key partnership formats tailored to the academic stage and goals
                  of schools, colleges, and higher-education institutions.
                </p>
              </div>
            </div>

            <div className="ses-cg-grid-3">
              {partnershipModels.map((model, idx) => (
                <article
                  key={model.title}
                  data-rev={`model-${idx}`}
                  style={{
                    transitionDelay: `${idx * 80}ms`,
                    "--accent": model.color,
                    "--card-bg": model.cardBg,
                  }}
                  className={`ses-cg-card ${revCls(`model-${idx}`)}`}
                >
                  <span className="ses-cg-card-shine" aria-hidden="true" />

                  <div className="ses-cg-card-head">
                    <span className="ses-cg-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-cg-chip">{model.tag}</span>
                  </div>

                  <div className="ses-cg-card-body">
                    <div className="ses-cg-icon-tile">{model.icon}</div>
                    <div className="ses-cg-text-stack">
                      <h3>{model.title}</h3>
                      <p>{model.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-cg-block">
            <div data-rev="h-why" className={`ses-cg-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-cg-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-cg-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Practical guidance grounded in institutional governance, network
                  reach, and end-to-end follow-through.
                </p>
              </div>
            </div>

            <div className="ses-cg-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 4) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-cg-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-cg-card-shine" aria-hidden="true" />

                  <div className="ses-cg-card-head">
                    <span className="ses-cg-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-cg-chip">SES Advantage</span>
                  </div>

                  <div className="ses-cg-card-body">
                    <div className="ses-cg-icon-tile">{item.icon}</div>
                    <div className="ses-cg-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Collaboration Process */}
          <div className="ses-cg-block">
            <div data-rev="h-proc" className={`ses-cg-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-cg-eyebrow">Workflow Overview</span>
                <h2 className="ses-cg-sub-heading">
                  Our Collaboration <span>Process</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Visual overview of how institutional partnerships are evaluated,
                  documented, and put into practice.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-cg-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-cg-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services academic and industry collaboration workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-cg-block">
            <div data-rev="h-docs" className={`ses-cg-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-cg-eyebrow">Preparation Guide</span>
                <h2 className="ses-cg-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Ensure you have these essential documents ready for a seamless
                  collaboration process.
                </p>
              </div>
            </div>

            <div className="ses-cg-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-cg-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-cg-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-cg-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Governance & Compliance Readiness Box */}
            <div
              data-rev="compliance-box"
              className={`ses-cg-compliance-card ${revCls("compliance-box")}`}
            >
              <div className="ses-cg-compliance-top">
                <span className="ses-cg-compliance-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Governance &amp; Readiness Key Points</h3>
              </div>
              <ul className="ses-cg-compliance-list">
                {complianceChecks.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Collaboration */}
          <div className="ses-cg-block">
            <div data-rev="h-out" className={`ses-cg-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-cg-eyebrow">Institutional Impact</span>
                <h2 className="ses-cg-sub-heading">
                  Outcomes of <span>Collaboration</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Measurable academic and institutional benefits when partnerships
                  are planned and executed well.
                </p>
              </div>
            </div>

            <div className="ses-cg-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-cg-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-cg-card-shine" aria-hidden="true" />
                  <div className="ses-cg-icon-tile ses-cg-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-cg-block">
            <div data-rev="h-blogs" className={`ses-cg-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-cg-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-cg-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-cg-sec-desc">
                  Further reading on academic partnerships, execution steps, and
                  regulatory compliance.
                </p>
              </div>
            </div>

            <div className="ses-cg-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-cg-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-cg-card-shine" aria-hidden="true" />

                  <div className="ses-cg-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services collaboration guidance`}
                      className="ses-cg-blog-img"
                    />
                    <span className="ses-cg-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-cg-blog-body">
                    <div className="ses-cg-blog-meta">
                      <span className="ses-cg-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-cg-blog-foot">
                      <a href={blog.link} className="ses-cg-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-cg-arrow" />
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
        .ses-cg-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-cg-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-cg-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-cg-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-cg-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-cg-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-cg-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-cg-banner-left {
          max-width: 740px;
        }

        .ses-cg-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-cg-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-cg-heading span,
        .ses-cg-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-cg-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-cg-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-cg-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-cg-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-cg-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-cg-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-cg-approach-card {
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

        .ses-cg-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-cg-approach-badge {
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

        .ses-cg-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-cg-block {
          margin-top: 84px;
        }

        .ses-cg-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-cg-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-cg-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-cg-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-cg-stage-tabs button {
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

        .ses-cg-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-cg-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-cg-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-cg-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-cg-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-cg-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-cg-card {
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

        .ses-cg-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-cg-card-shine {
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

        .ses-cg-card:hover .ses-cg-card-shine,
        .ses-cg-approach-card:hover .ses-cg-card-shine,
        .ses-cg-outcome-card:hover .ses-cg-card-shine,
        .ses-cg-process-card:hover .ses-cg-card-shine,
        .ses-cg-blog-card:hover .ses-cg-card-shine {
          left: 145%;
        }

        .ses-cg-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-cg-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-cg-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-cg-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-cg-icon-tile {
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

        .ses-cg-icon-center {
          margin: 0 auto 14px;
        }

        .ses-cg-card:hover .ses-cg-icon-tile,
        .ses-cg-outcome-card:hover .ses-cg-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-cg-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-cg-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-cg-deliverable-pill {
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

        .ses-cg-process-card {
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

        .ses-cg-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-cg-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-cg-doc-card {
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

        .ses-cg-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-cg-doc-ico {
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

        .ses-cg-doc-card:hover .ses-cg-doc-ico {
          transform: scale(1.08);
        }

        .ses-cg-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-cg-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-cg-compliance-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-cg-compliance-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-cg-compliance-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-cg-compliance-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-cg-compliance-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-cg-compliance-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-cg-outcome-card {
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

        .ses-cg-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-cg-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-cg-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-cg-blog-card {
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

        .ses-cg-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-cg-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-cg-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-cg-blog-card:hover .ses-cg-blog-img {
          transform: scale(1.08);
        }

        .ses-cg-blog-cat-badge {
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
          animation: sesPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-cg-blog-card:hover .ses-cg-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-cg-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-cg-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-cg-blog-date {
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

        .ses-cg-blog-card:hover .ses-cg-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-cg-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-cg-blog-card:hover .ses-cg-blog-body h3 {
          color: #D32F2F;
        }

        .ses-cg-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-cg-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-cg-link-btn {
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

        .ses-cg-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-cg-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-cg-link-btn:hover .ses-cg-arrow {
          transform: translateX(4px);
        }

        .ses-cg-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-cg-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-cg-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-cg-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-cg-section {
            padding: 84px 16px 72px;
          }

          .ses-cg-grid-2,
          .ses-cg-grid-3,
          .ses-cg-grid-4,
          .ses-cg-compliance-list {
            grid-template-columns: 1fr;
          }

          .ses-cg-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default Collaboration;