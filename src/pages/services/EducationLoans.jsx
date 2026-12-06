import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Education.png";
import blog1 from "../../assets/Securing.jpg";
import blog2 from "../../assets/Guidance.jpg";
import blog3 from "../../assets/Saving.jpg";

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

const educationLoansHrSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Educational Loans & Institutional HR Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Educational loan documentation and bank coordination, institutional budgeting and financial planning, HR policy and recruitment support, statutory compliance, and payroll and staff operations",
};

const steps = [
  {
    key: "loans",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Educational Loan Assistance",
    tag: "Stage 01 · Funding",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Guide institutions in applying for loans, organizing required records, and coordinating with banks and lending institutions.",
    deliverable: "Loan Application & Bank Record Pack",
  },
  {
    key: "budgeting",
    icon: <FaLightbulb size={24} />,
    title: "Budgeting & Financial Planning",
    tag: "Stage 02 · Finance",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Advise on fund allocation across campus facilities, faculty, and daily operations for steady financial control.",
    deliverable: "Campus & Operating Budget Plan",
  },
  {
    key: "hr-planning",
    icon: <FaUniversity size={24} />,
    title: "HR Planning & Recruitment",
    tag: "Stage 03 · Staffing",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Assist in drafting HR policies, hiring qualified faculty and staff, and defining clear reporting structures.",
    deliverable: "HR Policy & Staffing Structure",
  },
  {
    key: "compliance",
    icon: <FaFileAlt size={24} />,
    title: "Compliance & Documentation",
    tag: "Stage 04 · Records",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Keep loan documents, employment terms, and institutional records organized in line with applicable rules.",
    deliverable: "Compliance & Record Alignment",
  },
  {
    key: "operations",
    icon: <FaTools size={24} />,
    title: "Operational Support",
    tag: "Stage 05 · Systems",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Help institutions put HR workflows, payroll schedules, and staff development programs into regular practice.",
    deliverable: "Payroll & Staff Workflow Setup",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Expert Financial & HR Guidance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Practical support across institutional budgeting, staffing policies, and administrative records.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Support",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "From loan preparation to HR policy rollout, SES supports your institution at each step.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Trusted Network",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Familiarity with banking workflows, financial records, and educational sector practices.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Customized Solutions",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Plans tailored to each school or college's size, funding goals, and team structure.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Ethical & Transparent Practices",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Straightforward documentation guidance with clear terms and no shortcuts.",
  },
];

const documentChecklist = [
  { title: "Sanction Letter", detail: "Official bank loan approval record" },
  { title: "KYC Docs", detail: "Identity and address proofs for applicants" },
  { title: "Income Proof", detail: "Financial statements, salary slips, or ITR records" },
  { title: "HR Policy", detail: "Staff hiring, leave, and conduct guidelines" },
  { title: "Staff Contracts", detail: "Appointment letters and confidentiality agreements" },
  { title: "Payroll Plan", detail: "Structured salary, allowances, and benefit breakdown" },
];

const financeHrReadinessPoints = [
  "Keep financial statements, tax filings, and project cost estimates updated before bank submission",
  "Align faculty and administrative hiring plans with realistic monthly payroll budgets",
  "Maintain clear appointment letters, attendance rules, and grievance/conduct policies for all staff",
  "Review cash flow and repayment or payroll commitments on a regular monthly schedule",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Secured Funding",
    detail: "Better-prepared loan files and structured budgets.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Efficient HR Management",
    detail: "Clear staffing roles, hiring steps, and policies.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Operational Stability",
    detail: "Smooth payroll and day-to-day administrative flow.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Sustainable Growth",
    detail: "Balanced finances supporting long-term institution health.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "Loans & HR",
    date: "Nov 05, 2026",
    title: "Securing Educational Loans",
    description:
      "How organized records and budgets help institutions prepare for funding.",
    link: "/blogs/blog19",
  },
  {
    image: blog2,
    category: "Loans & HR",
    date: "Nov 24, 2026",
    title: "Staffing & HR Solutions",
    description:
      "Practical guidance on faculty hiring, contracts, and HR workflows.",
    link: "/blogs/blog20",
  },
  {
    image: blog3,
    category: "Loans & HR",
    date: "Dec 05, 2026",
    title: "Financial Planning For Institutions",
    description:
      "How to plan budgets, payroll, and resources steadily with SES support.",
    link: "/blogs/blog21",
  },
];

function EducationLoans() {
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

  const revCls = (key) => `ses-el-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-el-page">
      <Helmet>
        <html lang="en" />
        <title>
          Educational Loans &amp; Institutional HR Guidance | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Educational loan documentation guidance, institutional budgeting, and HR policy and staffing support by Shreepati Educational Services for schools, colleges, and training institutes."
        />
        <meta
          name="keywords"
          content="educational loan assistance, institutional HR planning and recruitment, school and college financial budgeting, HR policy and payroll support, educational finance consultancy, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Educational Loans & HR | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Structured support for educational loans, budgeting, HR policies, recruitment, and payroll operations for educational institutions."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(educationLoansHrSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-el-section">
        <div className="ses-el-ambient ses-el-ambient-one" aria-hidden="true" />
        <div className="ses-el-ambient ses-el-ambient-two" aria-hidden="true" />

        <div className="ses-el-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-el-banner ${revCls("top")}`}>
            <div className="ses-el-banner-left">
              <span className="ses-el-eyebrow">Service 07 · Finance &amp; Human Resources</span>
              <h1 className="ses-el-heading">
                Educational Loans &amp; <span>HR</span>
              </h1>
              <p className="ses-el-lead">
                Securing educational loans and managing human resources are
                essential parts of running a steady educational institution.
                Schools and colleges often need organized financial records for
                funding alongside clear HR policies and staffing structures for
                smooth day-to-day operations.
              </p>
            </div>

            <div className="ses-el-stats-strip">
              <div className="ses-el-stat-box">
                <strong>05</strong>
                <span>Service Stages</span>
              </div>
              <div className="ses-el-stat-box">
                <strong>06</strong>
                <span>Key Records</span>
              </div>
              <div className="ses-el-stat-box">
                <strong>05</strong>
                <span>SES Strengths</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-el-approach-card ${revCls("approach")}`}
          >
            <span className="ses-el-card-shine" aria-hidden="true" />
            <span className="ses-el-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we guide institutions in both
              educational loans and HR management. Our team helps organize loan
              documentation, plan budgets, recruit qualified staff, and put
              practical HR policies in place for dependable operations and
              long-term growth.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-el-block">
            <div data-rev="h-what" className={`ses-el-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-el-eyebrow">Finance &amp; Staffing Roadmap</span>
                <h2 className="ses-el-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-el-sec-desc">
                  Five stages covering loan support, budget planning, HR setup,
                  records compliance, and daily operations.
                </p>
              </div>

              <div
                className="ses-el-stage-tabs"
                role="tablist"
                aria-label="Filter educational loans and HR stages"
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
              className={`ses-el-grid-2 ${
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
                  className={`ses-el-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-el-card-shine" aria-hidden="true" />

                  <div className="ses-el-card-head">
                    <span className="ses-el-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-el-chip">{step.tag}</span>
                  </div>

                  <div className="ses-el-card-body">
                    <div className="ses-el-icon-tile">{step.icon}</div>
                    <div className="ses-el-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-el-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-el-block">
            <div data-rev="h-why" className={`ses-el-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-el-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-el-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-el-sec-desc">
                  Structured financial preparation, clear HR frameworks, and
                  transparent guidance for educational institutions.
                </p>
              </div>
            </div>

            <div className="ses-el-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-el-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-el-card-shine" aria-hidden="true" />

                  <div className="ses-el-card-head">
                    <span className="ses-el-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-el-chip">SES Advantage</span>
                  </div>

                  <div className="ses-el-card-body">
                    <div className="ses-el-icon-tile">{item.icon}</div>
                    <div className="ses-el-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Educational Loans & HR Process */}
          <div className="ses-el-block">
            <div data-rev="h-proc" className={`ses-el-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-el-eyebrow">Workflow Overview</span>
                <h2 className="ses-el-sub-heading">
                  Our Educational Loans &amp; HR <span>Process</span>
                </h2>
                <p className="ses-el-sec-desc">
                  Visual overview of how funding preparation, budget planning,
                  staffing policies, and HR operations work together.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-el-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-el-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services educational loans and institutional HR process workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-el-block">
            <div data-rev="h-docs" className={`ses-el-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-el-eyebrow">Preparation Guide</span>
                <h2 className="ses-el-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-el-sec-desc">
                  Core financial and human resource documents prepared for loan
                  and staffing workflows.
                </p>
              </div>
            </div>

            <div className="ses-el-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-el-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-el-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-el-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-el-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-el-readiness-top">
                <span className="ses-el-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Funding &amp; HR Readiness Key Points</h3>
              </div>
              <ul className="ses-el-readiness-list">
                {financeHrReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Education Loans & HR */}
          <div className="ses-el-block">
            <div data-rev="h-out" className={`ses-el-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-el-eyebrow">Institutional Impact</span>
                <h2 className="ses-el-sub-heading">
                  Outcomes of Education Loans &amp; <span>HR</span>
                </h2>
                <p className="ses-el-sec-desc">
                  Key advantages gained from organized funding support and clear
                  HR management.
                </p>
              </div>
            </div>

            <div className="ses-el-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-el-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-el-card-shine" aria-hidden="true" />
                  <div className="ses-el-icon-tile ses-el-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-el-block">
            <div data-rev="h-blogs" className={`ses-el-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-el-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-el-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-el-sec-desc">
                  Articles on educational loans, staffing and HR systems, and
                  institutional budgeting.
                </p>
              </div>
            </div>

            <div className="ses-el-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-el-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-el-card-shine" aria-hidden="true" />

                  <div className="ses-el-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services loans and HR guide`}
                      className="ses-el-blog-img"
                    />
                    <span className="ses-el-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-el-blog-body">
                    <div className="ses-el-blog-meta">
                      <span className="ses-el-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-el-blog-foot">
                      <a href={blog.link} className="ses-el-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-el-arrow" />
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
        .ses-el-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-el-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-el-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesElFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-el-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-el-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesElFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesElPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-el-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-el-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-el-banner-left {
          max-width: 740px;
        }

        .ses-el-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-el-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-el-heading span,
        .ses-el-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-el-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-el-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-el-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-el-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-el-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-el-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-el-approach-card {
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

        .ses-el-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-el-approach-badge {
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

        .ses-el-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-el-block {
          margin-top: 84px;
        }

        .ses-el-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-el-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-el-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-el-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-el-stage-tabs button {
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

        .ses-el-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-el-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-el-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-el-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-el-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-el-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-el-card {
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

        .ses-el-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-el-card-shine {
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

        .ses-el-card:hover .ses-el-card-shine,
        .ses-el-approach-card:hover .ses-el-card-shine,
        .ses-el-outcome-card:hover .ses-el-card-shine,
        .ses-el-process-card:hover .ses-el-card-shine,
        .ses-el-blog-card:hover .ses-el-card-shine {
          left: 145%;
        }

        .ses-el-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-el-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-el-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-el-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-el-icon-tile {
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

        .ses-el-icon-center {
          margin: 0 auto 14px;
        }

        .ses-el-card:hover .ses-el-icon-tile,
        .ses-el-outcome-card:hover .ses-el-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-el-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-el-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-el-deliverable-pill {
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

        .ses-el-process-card {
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

        .ses-el-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-el-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-el-doc-card {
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

        .ses-el-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-el-doc-ico {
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

        .ses-el-doc-card:hover .ses-el-doc-ico {
          transform: scale(1.08);
        }

        .ses-el-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-el-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-el-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-el-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-el-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-el-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-el-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-el-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-el-outcome-card {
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

        .ses-el-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-el-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-el-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-el-blog-card {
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

        .ses-el-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-el-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-el-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-el-blog-card:hover .ses-el-blog-img {
          transform: scale(1.08);
        }

        .ses-el-blog-cat-badge {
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
          animation: sesElPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-el-blog-card:hover .ses-el-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-el-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-el-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-el-blog-date {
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

        .ses-el-blog-card:hover .ses-el-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-el-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-el-blog-card:hover .ses-el-blog-body h3 {
          color: #D32F2F;
        }

        .ses-el-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-el-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-el-link-btn {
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

        .ses-el-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-el-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-el-link-btn:hover .ses-el-arrow {
          transform: translateX(4px);
        }

        .ses-el-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-el-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-el-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-el-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-el-section {
            padding: 84px 16px 72px;
          }

          .ses-el-grid-2,
          .ses-el-grid-3,
          .ses-el-grid-4,
          .ses-el-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-el-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default EducationLoans;