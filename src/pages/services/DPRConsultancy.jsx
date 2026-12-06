import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Consultancy.png";
import blog1 from "../../assets/Report.jpg";
import blog2 from "../../assets/Planning.jpg";
import blog3 from "../../assets/Support.jpg";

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

const dprConsultancySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Detailed Project Report (DPR) & Educational Consultancy",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Detailed Project Report preparation, financial feasibility and budgeting, campus and academic planning, regulatory compliance, and institutional consultancy",
};

const steps = [
  {
    key: "assessment",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Institutional Assessment & Planning",
    tag: "Stage 01 · Discovery",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Analyze objectives, market demand, resources, and strategic goals for your educational project.",
    deliverable: "Market Demand & Strategic Scope Brief",
  },
  {
    key: "financial",
    icon: <FaLightbulb size={24} />,
    title: "Financial Feasibility & Budgeting",
    tag: "Stage 02 · Financials",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Prepare detailed financial plans, funding projections, and resource allocation reports.",
    deliverable: "Capex, Opex & Cash Flow Model",
  },
  {
    key: "infrastructure",
    icon: <FaUniversity size={24} />,
    title: "Infrastructure & Academic Planning",
    tag: "Stage 03 · Blueprint",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Advise on campus design, facilities, faculty requirements, and curriculum structure.",
    deliverable: "Campus, Facility & Academic Plan",
  },
  {
    key: "compliance",
    icon: <FaFileAlt size={24} />,
    title: "Regulatory & Legal Compliance",
    tag: "Stage 04 · Norms",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Ensure the Detailed Project Report meets board, university, and government norms.",
    deliverable: "Statutory & Board Alignment Check",
  },
  {
    key: "implementation",
    icon: <FaTools size={24} />,
    title: "Implementation Recommendations",
    tag: "Stage 05 · Execution",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Provide actionable steps, timelines, and guidance to convert the DPR into successful operations.",
    deliverable: "Phased Rollout & Action Roadmap",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Expertise in Educational Planning",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Experience preparing Detailed Project Reports for schools, colleges, and training institutes.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Consultancy",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "From research and drafting to actionable recommendations, SES supports your project at every step.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Regulatory & Financial Accuracy",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "DPRs structured to align with academic, statutory, and financial planning standards.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Customized Solutions",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Every report is tailored to the institution's vision, program scope, and available resources.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Trusted Advisory Network",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Strong familiarity with educational boards, universities, and institutional stakeholders.",
  },
];

const documentChecklist = [
  { title: "Feasibility Study", detail: "Market demand and local competition data" },
  { title: "3-Year Projection", detail: "Estimated revenue, expenses, and cash flow" },
  { title: "Infrastructure Audit", detail: "Assessment of land, buildings, and facilities" },
  { title: "Fund Flow", detail: "Documentation of capital and funding sources" },
  { title: "Academic Plan", detail: "Proposed departments, grades, and courses" },
  { title: "Risk Report", detail: "Mitigation plan for legal and operational risks" },
];

const dprReadinessPoints = [
  "Keep financial assumptions realistic with clear separation of capital and recurring costs",
  "Tie proposed academic programs and intake capacities directly to space and staffing norms",
  "Document risk factors, statutory dependencies, and implementation milestones clearly",
  "Maintain consistent figures across feasibility tables, budgets, and supporting records",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Informed Decision Making",
    detail: "Clear data to guide promoter and stakeholder choices.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Operational Readiness",
    detail: "Structured academic, facility, and staffing plans.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Financial & Academic Clarity",
    detail: "Balanced budgets paired with realistic academic scope.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Sustainable Growth Strategy",
    detail: "A practical roadmap for multi-year institutional progress.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "DPR & Consultancy",
    date: "Oct 28, 2026",
    title: "Importance of DPRs in Education",
    description:
      "How a Detailed Project Report helps plan finances, academics, and infrastructure.",
    link: "/blogs/blog13",
  },
  {
    image: blog2,
    category: "DPR & Consultancy",
    date: "Nov 18, 2026",
    title: "Planning Educational Projects Effectively",
    description:
      "How structured planning supports smooth execution from concept to completion.",
    link: "/blogs/blog14",
  },
  {
    image: blog3,
    category: "DPR & Consultancy",
    date: "Dec 04, 2026",
    title: "Consultancy Support & Institutional Growth",
    description:
      "Avoiding common planning pitfalls and building sustainable institutional growth.",
    link: "/blogs/blog15",
  },
];

function DPRConsultancy() {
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

  const revCls = (key) => `ses-dpr-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-dpr-page">
      <Helmet>
        <html lang="en" />
        <title>
          DPR &amp; Educational Consultancy Services | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Detailed Project Report (DPR) preparation and educational consultancy by Shreepati Educational Services. Financial feasibility, infrastructure and academic planning, regulatory compliance, and implementation guidance."
        />
        <meta
          name="keywords"
          content="Detailed Project Report DPR education, educational consultancy services, school and college DPR preparation, financial feasibility and project report, institutional planning consultancy, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="DPR & Consultancy Services | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="End-to-end Detailed Project Report (DPR) and educational consultancy covering feasibility, financial projections, compliance, and rollout."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(dprConsultancySchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-dpr-section">
        <div className="ses-dpr-ambient ses-dpr-ambient-one" aria-hidden="true" />
        <div className="ses-dpr-ambient ses-dpr-ambient-two" aria-hidden="true" />

        <div className="ses-dpr-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-dpr-banner ${revCls("top")}`}>
            <div className="ses-dpr-banner-left">
              <span className="ses-dpr-eyebrow">Service 05 · Project Planning &amp; Advisory</span>
              <h1 className="ses-dpr-heading">
                DPR &amp; <span>Consultancy</span>
              </h1>
              <p className="ses-dpr-lead">
                Detailed Project Reports (DPRs) are essential for planning,
                funding, and executing educational institutions. A structured DPR
                evaluates academic programs, campus infrastructure, financial
                viability, staffing, and regulatory requirements so founders can
                make informed decisions and avoid operational hurdles.
              </p>
            </div>

            <div className="ses-dpr-stats-strip">
              <div className="ses-dpr-stat-box">
                <strong>05</strong>
                <span>DPR Stages</span>
              </div>
              <div className="ses-dpr-stat-box">
                <strong>06</strong>
                <span>Core Inputs</span>
              </div>
              <div className="ses-dpr-stat-box">
                <strong>05</strong>
                <span>SES Strengths</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-dpr-approach-card ${revCls("approach")}`}
          >
            <span className="ses-dpr-card-shine" aria-hidden="true" />
            <span className="ses-dpr-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we provide end-to-end
              consultancy and Detailed Project Report (DPR) preparation for
              educational institutions. Our team focuses on accurate research,
              structured reporting, and practical recommendations to guide your
              project from concept to operational execution.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-dpr-block">
            <div data-rev="h-what" className={`ses-dpr-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-dpr-eyebrow">DPR Roadmap</span>
                <h2 className="ses-dpr-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-dpr-sec-desc">
                  Five stages taking an educational project from initial
                  assessment to actionable implementation steps.
                </p>
              </div>

              <div
                className="ses-dpr-stage-tabs"
                role="tablist"
                aria-label="Filter DPR consultancy stages"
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
              className={`ses-dpr-grid-2 ${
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
                  className={`ses-dpr-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-dpr-card-shine" aria-hidden="true" />

                  <div className="ses-dpr-card-head">
                    <span className="ses-dpr-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-dpr-chip">{step.tag}</span>
                  </div>

                  <div className="ses-dpr-card-body">
                    <div className="ses-dpr-icon-tile">{step.icon}</div>
                    <div className="ses-dpr-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-dpr-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-dpr-block">
            <div data-rev="h-why" className={`ses-dpr-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-dpr-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-dpr-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-dpr-sec-desc">
                  Structured reporting, regulatory alignment, and tailored
                  planning for educational promoters.
                </p>
              </div>
            </div>

            <div className="ses-dpr-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-dpr-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-dpr-card-shine" aria-hidden="true" />

                  <div className="ses-dpr-card-head">
                    <span className="ses-dpr-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-dpr-chip">SES Advantage</span>
                  </div>

                  <div className="ses-dpr-card-body">
                    <div className="ses-dpr-icon-tile">{item.icon}</div>
                    <div className="ses-dpr-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our DPR & Consultancy Process */}
          <div className="ses-dpr-block">
            <div data-rev="h-proc" className={`ses-dpr-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-dpr-eyebrow">Workflow Overview</span>
                <h2 className="ses-dpr-sub-heading">
                  Our DPR &amp; Consultancy <span>Process</span>
                </h2>
                <p className="ses-dpr-sec-desc">
                  Visual overview of how project assessment, financial
                  modeling, compliance checks, and rollout planning connect.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-dpr-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-dpr-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services Detailed Project Report and educational consultancy workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-dpr-block">
            <div data-rev="h-docs" className={`ses-dpr-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-dpr-eyebrow">Preparation Guide</span>
                <h2 className="ses-dpr-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-dpr-sec-desc">
                  Key inputs and planning records used to build an accurate and
                  comprehensive DPR.
                </p>
              </div>
            </div>

            <div className="ses-dpr-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-dpr-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-dpr-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-dpr-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-dpr-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-dpr-readiness-top">
                <span className="ses-dpr-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>DPR Quality &amp; Planning Key Points</h3>
              </div>
              <ul className="ses-dpr-readiness-list">
                {dprReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of DPR & Consultancy */}
          <div className="ses-dpr-block">
            <div data-rev="h-out" className={`ses-dpr-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-dpr-eyebrow">Institutional Impact</span>
                <h2 className="ses-dpr-sub-heading">
                  Outcomes of DPR &amp; <span>Consultancy</span>
                </h2>
                <p className="ses-dpr-sec-desc">
                  Key benefits gained when institutional projects are backed by
                  structured DPR planning.
                </p>
              </div>
            </div>

            <div className="ses-dpr-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-dpr-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-dpr-card-shine" aria-hidden="true" />
                  <div className="ses-dpr-icon-tile ses-dpr-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-dpr-block">
            <div data-rev="h-blogs" className={`ses-dpr-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-dpr-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-dpr-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-dpr-sec-desc">
                  Articles on DPR planning, educational project execution, and
                  consultancy support.
                </p>
              </div>
            </div>

            <div className="ses-dpr-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-dpr-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-dpr-card-shine" aria-hidden="true" />

                  <div className="ses-dpr-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services DPR consultancy`}
                      className="ses-dpr-blog-img"
                    />
                    <span className="ses-dpr-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-dpr-blog-body">
                    <div className="ses-dpr-blog-meta">
                      <span className="ses-dpr-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-dpr-blog-foot">
                      <a href={blog.link} className="ses-dpr-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-dpr-arrow" />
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
        .ses-dpr-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-dpr-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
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
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-dpr-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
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

        @keyframes sesDprPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-dpr-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-dpr-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-dpr-banner-left {
          max-width: 740px;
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
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-dpr-heading span,
        .ses-dpr-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-dpr-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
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
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-dpr-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-dpr-approach-card {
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

        .ses-dpr-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-dpr-approach-badge {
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

        .ses-dpr-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-dpr-block {
          margin-top: 84px;
        }

        .ses-dpr-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-dpr-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-dpr-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-dpr-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-dpr-stage-tabs button {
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

        .ses-dpr-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-dpr-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-dpr-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-dpr-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-dpr-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-dpr-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-dpr-card {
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

        .ses-dpr-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-dpr-card-shine {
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

        .ses-dpr-card:hover .ses-dpr-card-shine,
        .ses-dpr-approach-card:hover .ses-dpr-card-shine,
        .ses-dpr-outcome-card:hover .ses-dpr-card-shine,
        .ses-dpr-process-card:hover .ses-dpr-card-shine,
        .ses-dpr-blog-card:hover .ses-dpr-card-shine {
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
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-dpr-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-dpr-icon-tile {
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

        .ses-dpr-icon-center {
          margin: 0 auto 14px;
        }

        .ses-dpr-card:hover .ses-dpr-icon-tile,
        .ses-dpr-outcome-card:hover .ses-dpr-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-dpr-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-dpr-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-dpr-deliverable-pill {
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

        .ses-dpr-process-card {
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

        .ses-dpr-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-dpr-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-dpr-doc-card {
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

        .ses-dpr-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-dpr-doc-ico {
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

        .ses-dpr-doc-card:hover .ses-dpr-doc-ico {
          transform: scale(1.08);
        }

        .ses-dpr-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-dpr-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-dpr-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-dpr-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-dpr-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-dpr-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-dpr-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-dpr-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-dpr-outcome-card {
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

        .ses-dpr-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-dpr-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-dpr-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-dpr-blog-card {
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

        .ses-dpr-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-dpr-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-dpr-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-dpr-blog-card:hover .ses-dpr-blog-img {
          transform: scale(1.08);
        }

        .ses-dpr-blog-cat-badge {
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
          animation: sesDprPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-dpr-blog-card:hover .ses-dpr-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-dpr-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-dpr-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-dpr-blog-date {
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

        .ses-dpr-blog-card:hover .ses-dpr-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-dpr-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-dpr-blog-card:hover .ses-dpr-blog-body h3 {
          color: #D32F2F;
        }

        .ses-dpr-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-dpr-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-dpr-link-btn {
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

        .ses-dpr-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-dpr-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-dpr-link-btn:hover .ses-dpr-arrow {
          transform: translateX(4px);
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

        @media (max-width: 1024px) {
          .ses-dpr-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-dpr-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-dpr-section {
            padding: 84px 16px 72px;
          }

          .ses-dpr-grid-2,
          .ses-dpr-grid-3,
          .ses-dpr-grid-4,
          .ses-dpr-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-dpr-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default DPRConsultancy;