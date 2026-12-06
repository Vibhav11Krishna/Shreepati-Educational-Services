import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/College.png";
import naacLogo from "../../assets/Nacc.png";
import ugcLogo from "../../assets/Ugc.png";
import aicteLogo from "../../assets/Aictce.png";
import incLogo from "../../assets/inc.png";
import pciLogo from "../../assets/Pci.png";
import akuLogo from "../../assets/Aku.png";
import beuLogo from "../../assets/Beu.png";
import bteLogo from "../../assets/Bte.png";
import madhyaLogo from "../../assets/Madhya.jpg";
import blog1 from "../../assets/Starting.jpg";
import blog2 from "../../assets/Faculty.jpg";
import blog3 from "../../assets/Requirements.jpg";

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

const newInstitutionSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "New Educational Institution Setup & Approval Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "New college and higher educational institution establishment, feasibility and DPR alignment, UGC, AICTE, and NAAC readiness, and statutory approval support",
};
const steps = [
  {
    key: "feasibility",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Feasibility & Planning",
    tag: "Stage 01 · Planning",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Analyze location, resources, demand, and academic focus to determine viability.",
    deliverable: "Feasibility & Demand Study",
  },
  {
    key: "regulatory",
    icon: <FaLightbulb size={24} />,
    title: "Regulatory & Legal Compliance",
    tag: "Stage 02 · Compliance",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Guide colleges to meet state, central, and university regulations, including affiliation and approvals.",
    deliverable: "Statutory & Policy Alignment",
  },
  {
    key: "infrastructure",
    icon: <FaUniversity size={24} />,
    title: "Infrastructure & Academic Design",
    tag: "Stage 03 · Campus & Academics",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Advise on classrooms, labs, libraries, faculty recruitment, and curriculum structure.",
    deliverable: "Space, Lab & Staffing Blueprint",
  },
  {
    key: "documentation",
    icon: <FaFileAlt size={24} />,
    title: "Documentation & Approvals",
    tag: "Stage 04 · Submissions",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Prepare all necessary documentation for boards, universities, and inspection authorities.",
    deliverable: "Approval & Inspection File",
  },
  {
    key: "implementation",
    icon: <FaTools size={24} />,
    title: "Implementation Support",
    tag: "Stage 05 · Launch",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Step-by-step guidance for starting operations, admissions, and governance.",
    deliverable: "Operational Launch Checklist",
  },
];

const universitiesList = [
  { src: akuLogo, name: "AKU" },
  { src: beuLogo, name: "BEU" },
  { src: bteLogo, name: "BTE" },
  { src: madhyaLogo, name: "University / Board" },
];

const approvalsList = [
  { src: naacLogo, name: "NAAC" },
  { src: ugcLogo, name: "UGC" },
  { src: aicteLogo, name: "AICTE" },
  { src: pciLogo, name: "PCI" },
  { src: incLogo, name: "INC" },
];

const documentChecklist = [
  { title: "Project Report (DPR)", detail: "10-year roadmap for the college" },
  { title: "CLU Document", detail: "Legal land-use conversion permit" },
  { title: "Site Blueprints", detail: "Architectural maps of labs/blocks" },
  { title: "Endowment Proof", detail: "Required reserve fund bank records" },
  { title: "Regulatory App", detail: "Prepared AICTE/UGC entry forms" },
  { title: "Library Register", detail: "List of titles per minimum norms" },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Expert Guidance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Years of experience in college setups and education consultancy.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Support",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "From planning to operational launch, we handle all critical steps.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Compliance Assurance",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "We ensure all processes meet legal and academic requirements.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Trusted Network",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Strong connections with universities, boards, and regulatory authorities.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Sustainable Strategy",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Focused on long-term growth, quality education, and institutional stability.",
  },
];

const setupReadinessPoints = [
  "Align land area, built-up space, and reserve funds with council and university norms",
  "Structure academic departments, lab equipment lists, and faculty qualifications early",
  "Maintain complete DPR, land, safety, and financial records ahead of inspections",
  "Plan admissions, governance committees, and academic calendars before launch",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Fully Recognized Institution",
    detail: "Structured setup aligned with statutory approval and recognition norms.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Operational Readiness",
    detail: "Campus facilities, faculty roles, and systems prepared for launch.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Academic Credibility",
    detail: "Sound curriculum, lab setup, and academic governance from day one.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Sustainable Growth",
    detail: "Long-term institutional stability and scalable expansion path.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "New Institutions Setups",
    date: "Oct 22, 2026",
    title: "Starting A New College",
    description:
      "Key steps from planning to infrastructure and staff setup",
    link: "/blogs/blog7",
  },
  {
    image: blog2,
    category: "New Institutions Setups",
    date: "Nov 12, 2026",
    title: "Setting Up Faculty & Courses",
    description:
      "SES guidance on hiring, course design, and administration",
    link: "/blogs/blog8",
  },
  {
    image: blog3,
    category: "New Institutions Setups",
    date: "Dec 01, 2026",
    title: "Regulatory Compliance Made Easy",
    description:
      "Meet all legal and academic requirements smoothly",
    link: "/blogs/blog9",
  },
];

function NewInstitutions() {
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

  const revCls = (key) => `ses-ni-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

<Helmet>
  <html lang="en" />
  <title>
    New Educational Institutions Setup &amp; Advisory | Shreepati Educational Services
  </title>
  <meta
    name="description"
    content="End-to-end guidance for establishing new educational institutions and colleges in Bihar and India by Shreepati Educational Services. Support with feasibility, statutory setup, campus and academic planning, and launch readiness."
  />
  <meta
    name="keywords"
    content="new educational institution setup, how to start a college, higher education consultancy, UGC AICTE NAAC readiness, college infrastructure and approval guidance, institutional feasibility and planning, Shreepati Educational Services"
  />
  <meta
    property="og:title"
    content="New Institutions Setup Advisory | Shreepati Educational Services"
  />
  <meta
    property="og:description"
    content="Structured guidance for establishing new colleges and educational institutions from feasibility and compliance to launch readiness."
  />
  <meta property="og:type" content="website" />
  <script type="application/ld+json">{JSON.stringify(newInstitutionSchema)}</script>
</Helmet>
      
  return (
    <div ref={sectionRef} className="ses-ni-page">
      <Navbar />

      <section className="ses-ni-section">
        <div className="ses-ni-ambient ses-ni-ambient-one" aria-hidden="true" />
        <div className="ses-ni-ambient ses-ni-ambient-two" aria-hidden="true" />

        <div className="ses-ni-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-ni-banner ${revCls("top")}`}>
            <div className="ses-ni-banner-left">
              <span className="ses-ni-eyebrow">Service 03 · Campus &amp; Institutional Launch</span>
              <h1 className="ses-ni-heading">
                New Institutions <span>Setups</span>
              </h1>
              <p className="ses-ni-lead">
                Starting a new college requires careful planning, compliance with
                regulatory norms, and strategic academic design. Institutions
                must ensure proper infrastructure, staffing, curriculum, and
                approvals before operations begin.
              </p>
            </div>

            <div className="ses-ni-stats-strip">
              <div className="ses-ni-stat-box">
                <strong>05</strong>
                <span>Setup Stages</span>
              </div>
              <div className="ses-ni-stat-box">
                <strong>06</strong>
                <span>Core Documents</span>
              </div>
              <div className="ses-ni-stat-box">
                <strong>09</strong>
                <span>Bodies &amp; Councils</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-ni-approach-card ${revCls("approach")}`}
          >
            <span className="ses-ni-card-shine" aria-hidden="true" />
            <span className="ses-ni-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we guide institutions through
              every stage of college setup from initial concept to full-fledged
              recognition. Our team ensures that legal, academic, and operational
              requirements are met efficiently.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-ni-block">
            <div data-rev="h-what" className={`ses-ni-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-ni-eyebrow">Setup Roadmap</span>
                <h2 className="ses-ni-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Five stages covering feasibility, compliance, campus design,
                  approvals, and operational launch.
                </p>
              </div>

              <div
                className="ses-ni-stage-tabs"
                role="tablist"
                aria-label="Filter setup stages"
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
              className={`ses-ni-grid-2 ${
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
                  className={`ses-ni-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-ni-card-shine" aria-hidden="true" />

                  <div className="ses-ni-card-head">
                    <span className="ses-ni-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-ni-chip">{step.tag}</span>
                  </div>

                  <div className="ses-ni-card-body">
                    <div className="ses-ni-icon-tile">{step.icon}</div>
                    <div className="ses-ni-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-ni-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Universities We Coordinate With */}
          <div className="ses-ni-block">
            <div data-rev="h-univ" className={`ses-ni-sec-head ${revCls("h-univ")}`}>
              <div>
                <span className="ses-ni-eyebrow">Academic Coordination</span>
                <h2 className="ses-ni-sub-heading">
                  Universities We Coordinate <span>With</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Key university and technical board touchpoints across
                  institutional setup workflows.
                </p>
              </div>
            </div>

            <div
              data-rev="univ-box"
              className={`ses-ni-logos-card ${revCls("univ-box")}`}
            >
              <span className="ses-ni-card-shine" aria-hidden="true" />
              <div className="ses-ni-logos-grid ses-ni-logos-4">
                {universitiesList.map((item, idx) => (
                  <div
                    key={`${item.name}-${idx}`}
                    className="ses-ni-logo-tile"
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      className="ses-ni-logo-img"
                    />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Government Approvals */}
          <div className="ses-ni-block">
            <div data-rev="h-gov" className={`ses-ni-sec-head ${revCls("h-gov")}`}>
              <div>
                <span className="ses-ni-eyebrow">Statutory &amp; Council Bodies</span>
                <h2 className="ses-ni-sub-heading">
                  Government <span>Approvals</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  National councils and regulatory authorities relevant to
                  program approvals and institutional standards.
                </p>
              </div>
            </div>

            <div
              data-rev="gov-box"
              className={`ses-ni-logos-card ${revCls("gov-box")}`}
            >
              <span className="ses-ni-card-shine" aria-hidden="true" />
              <div className="ses-ni-logos-grid ses-ni-logos-5">
                {approvalsList.map((item, idx) => (
                  <div
                    key={`${item.name}-${idx}`}
                    className="ses-ni-logo-tile"
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      className="ses-ni-logo-img"
                    />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-ni-block">
            <div data-rev="h-why" className={`ses-ni-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-ni-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-ni-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Structured guidance from early planning to smooth institutional
                  operations.
                </p>
              </div>
            </div>

            <div className="ses-ni-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-ni-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-ni-card-shine" aria-hidden="true" />

                  <div className="ses-ni-card-head">
                    <span className="ses-ni-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-ni-chip">SES Advantage</span>
                  </div>

                  <div className="ses-ni-card-body">
                    <div className="ses-ni-icon-tile">{item.icon}</div>
                    <div className="ses-ni-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our College Setup Process */}
          <div className="ses-ni-block">
            <div data-rev="h-proc" className={`ses-ni-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-ni-eyebrow">Workflow Overview</span>
                <h2 className="ses-ni-sub-heading">
                  Our College Setup <span>Process</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Visual flow of how new institution planning, approvals, and
                  launch readiness come together.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-ni-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-ni-card-shine" aria-hidden="true" />
              <img src={processImg} alt="College Setup Process" />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-ni-block">
            <div data-rev="h-docs" className={`ses-ni-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-ni-eyebrow">Preparation Guide</span>
                <h2 className="ses-ni-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Ensure you have these essential documents ready for a seamless
                  setup and approval process.
                </p>
              </div>
            </div>

            <div className="ses-ni-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-ni-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-ni-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-ni-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Setup Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-ni-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-ni-readiness-top">
                <span className="ses-ni-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Pre-Launch Readiness Key Points</h3>
              </div>
              <ul className="ses-ni-readiness-list">
                {setupReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of New Institutions Setup */}
          <div className="ses-ni-block">
            <div data-rev="h-out" className={`ses-ni-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-ni-eyebrow">Institutional Impact</span>
                <h2 className="ses-ni-sub-heading">
                  Outcomes of New Institutions <span>Setup</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Long-term institutional outcomes achieved when planning and
                  compliance are executed systematically.
                </p>
              </div>
            </div>

            <div className="ses-ni-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-ni-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-ni-card-shine" aria-hidden="true" />
                  <div className="ses-ni-icon-tile ses-ni-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-ni-block">
            <div data-rev="h-blogs" className={`ses-ni-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-ni-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-ni-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-ni-sec-desc">
                  Guides on starting a new college, setting up faculty and
                  courses, and navigating compliance.
                </p>
              </div>
            </div>

            <div className="ses-ni-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-ni-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-ni-card-shine" aria-hidden="true" />

                  <div className="ses-ni-blog-img-box">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="ses-ni-blog-img"
                    />
                    <span className="ses-ni-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-ni-blog-body">
                    <div className="ses-ni-blog-meta">
                      <span className="ses-ni-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-ni-blog-foot">
                      <a href={blog.link} className="ses-ni-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-ni-arrow" />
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
        .ses-ni-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-ni-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        /* Ambient Warm Glows */
        .ses-ni-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesNiFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-ni-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-ni-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesNiFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesNiPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-ni-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        /* Header Banner */
        .ses-ni-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-ni-banner-left {
          max-width: 740px;
        }

        .ses-ni-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-ni-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-ni-heading span,
        .ses-ni-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-ni-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-ni-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-ni-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-ni-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-ni-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-ni-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        /* Approach Card */
        .ses-ni-approach-card {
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

        .ses-ni-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-ni-approach-badge {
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

        .ses-ni-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        /* Blocks */
        .ses-ni-block {
          margin-top: 84px;
        }

        .ses-ni-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-ni-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-ni-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        /* Stage Tabs */
        .ses-ni-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-ni-stage-tabs button {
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

        .ses-ni-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-ni-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        /* Grids */
        .ses-ni-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-ni-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-ni-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-ni-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        /* Tinted Cards */
        .ses-ni-card {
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

        .ses-ni-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-ni-card-shine {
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

        .ses-ni-card:hover .ses-ni-card-shine,
        .ses-ni-approach-card:hover .ses-ni-card-shine,
        .ses-ni-logos-card:hover .ses-ni-card-shine,
        .ses-ni-outcome-card:hover .ses-ni-card-shine,
        .ses-ni-process-card:hover .ses-ni-card-shine,
        .ses-ni-blog-card:hover .ses-ni-card-shine {
          left: 145%;
        }

        .ses-ni-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-ni-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-ni-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-ni-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-ni-icon-tile {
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

        .ses-ni-icon-center {
          margin: 0 auto 14px;
        }

        .ses-ni-card:hover .ses-ni-icon-tile,
        .ses-ni-outcome-card:hover .ses-ni-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-ni-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ni-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-ni-deliverable-pill {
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

        /* Logos Card */
        .ses-ni-logos-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 20px;
          padding: 32px 26px;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          transition: transform 0.32s ease, box-shadow 0.32s ease;
        }

        .ses-ni-logos-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.14);
        }

        .ses-ni-logos-grid {
          display: grid;
          gap: 20px;
          align-items: center;
        }

        .ses-ni-logos-4 {
          grid-template-columns: repeat(4, 1fr);
        }

        .ses-ni-logos-5 {
          grid-template-columns: repeat(5, 1fr);
        }

        .ses-ni-logo-tile {
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.22);
          border-radius: 16px;
          padding: 16px 14px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 132px;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, background 0.3s ease;
        }

        .ses-ni-logo-tile:hover {
          transform: translateY(-5px) scale(1.03);
          background: #fff;
          box-shadow: 0 12px 24px rgba(255, 102, 0, 0.16);
        }

        .ses-ni-logo-img {
          width: 112px;
          height: 68px;
          object-fit: contain;
          display: block;
          transition: transform 0.3s ease;
        }

        .ses-ni-logo-tile:hover .ses-ni-logo-img {
          transform: scale(1.06);
        }

        .ses-ni-logo-tile span {
          font-size: 0.78rem;
          font-weight: 700;
          color: #8f2d19;
        }

        /* Process Card */
        .ses-ni-process-card {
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

        .ses-ni-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-ni-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        /* Checklist Cards */
        .ses-ni-doc-card {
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

        .ses-ni-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-ni-doc-ico {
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

        .ses-ni-doc-card:hover .ses-ni-doc-ico {
          transform: scale(1.08);
        }

        .ses-ni-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ni-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        /* Readiness Box */
        .ses-ni-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-ni-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-ni-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-ni-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-ni-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ni-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        /* Outcomes */
        .ses-ni-outcome-card {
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

        .ses-ni-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-ni-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-ni-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        /* Blogs */
        .ses-ni-blog-card {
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

        .ses-ni-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-ni-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-ni-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ni-blog-card:hover .ses-ni-blog-img {
          transform: scale(1.08);
        }

        .ses-ni-blog-cat-badge {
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
          animation: sesNiPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-ni-blog-card:hover .ses-ni-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-ni-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-ni-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-ni-blog-date {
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

        .ses-ni-blog-card:hover .ses-ni-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-ni-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-ni-blog-card:hover .ses-ni-blog-body h3 {
          color: #D32F2F;
        }

        .ses-ni-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-ni-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-ni-link-btn {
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

        .ses-ni-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-ni-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-ni-link-btn:hover .ses-ni-arrow {
          transform: translateX(4px);
        }

        /* Scroll Reveal */
        .ses-ni-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ni-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 1080px) {
          .ses-ni-logos-5 {
            grid-template-columns: repeat(3, 1fr);
          }

          .ses-ni-logos-4 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 1024px) {
          .ses-ni-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-ni-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-ni-section {
            padding: 84px 16px 72px;
          }

          .ses-ni-grid-2,
          .ses-ni-grid-3,
          .ses-ni-grid-4,
          .ses-ni-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-ni-logos-5,
          .ses-ni-logos-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-ni-card {
            padding: 20px;
          }
        }

        @media (max-width: 480px) {
          .ses-ni-logos-5,
          .ses-ni-logos-4 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default NewInstitutions;