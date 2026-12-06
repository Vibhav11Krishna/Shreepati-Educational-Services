import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/School.png";
import cbseLogo from "../../assets/Cbse.png";
import biharLogo from "../../assets/Bihar.jpg";
import madhyaLogo from "../../assets/Madhya.jpg";
import blog1 from "../../assets/Estabilish.jpg";
import blog2 from "../../assets/Government.jpg";
import blog3 from "../../assets/Staffing.jpg";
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

const newSchoolSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "New School Setup & Board Compliance Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "New school establishment guidance, land and building safety compliance, NOC and recognition support, CBSE and state board readiness, and school launch planning",
};

const steps = [
  {
    key: "feasibility",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Location & Demand Assessment",
    tag: "Stage 01 · Feasibility",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Evaluate catchment demand, competitor landscape, land suitability, and grade-level expansion plans.",
    deliverable: "Site & Catchment Feasibility Brief",
  },
  {
    key: "legal",
    icon: <FaFileAlt size={24} />,
    title: "Society / Trust & Land Documentation",
    tag: "Stage 02 · Legal Base",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Organize sponsoring society or trust records, land ownership or lease proofs, and statutory school documents.",
    deliverable: "School Legal & Land Record File",
  },
  {
    key: "safety",
    icon: <FaUniversity size={24} />,
    title: "Campus, Safety & Lab Readiness",
    tag: "Stage 03 · Infrastructure",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Structure classrooms, science and computer labs, library space, playgrounds, fire/building safety, and sanitation.",
    deliverable: "Campus & Safety Compliance Checklist",
  },
  {
    key: "approvals",
    icon: <FaLightbulb size={24} />,
    title: "NOC, Recognition & Board Alignment",
    tag: "Stage 04 · Approvals",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Prepare supporting records and workflows for state recognition, NOCs, and board affiliation readiness.",
    deliverable: "Approval & Inspection Readiness Pack",
  },
  {
    key: "launch",
    icon: <FaTools size={24} />,
    title: "Admissions, Staffing & School Launch",
    tag: "Stage 05 · Launch",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Support principal and teacher hiring plans, academic calendar setup, parent communication, and opening rollout.",
    deliverable: "Opening & Admission Readiness Plan",
  },
];

const boardsList = [
  { src: cbseLogo, name: "CBSE School Norms" },
  { src: biharLogo, name: "Bihar State School Norms" },
  { src: madhyaLogo, name: "Regional Board Standards" },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "School-Specific Guidance",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Focused support for promoters and trusts launching primary, secondary, or senior secondary schools.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Clear Compliance Tracking",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Helps keep safety certificates, land records, and facility norms organized ahead of verification.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Setup Support",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Guides you from early feasibility and planning through pre-launch school readiness.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Practical Execution Focus",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Actionable steps tailored to your campus size, budget, and local admission timelines.",
  },
];

const documentChecklist = [
  { title: "Trust / Society Deed", detail: "Registration and governing body records" },
  { title: "Land & Building Proof", detail: "Deed/lease and building safety records" },
  { title: "Fire & Water Safety", detail: "Safety clearances and drinking water tests" },
  { title: "Classroom & Lab Plan", detail: "Room layout, labs, library, and play area" },
  { title: "Staff & Academic Plan", detail: "Teaching staff structure and grade plan" },
  { title: "Budget & Fee Structure", detail: "Setup budget and operating estimates" },
];

const schoolReadinessPoints = [
  "Confirm land/building eligibility, child safety norms, and essential certificates early",
  "Plan classrooms, labs, library, toilets, and play area according to target grade levels",
  "Maintain complete, verifiable copies of all statutory, safety, and society records",
  "Align admissions, academic policies, and staffing timelines before opening day",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Structured School Launch",
    detail: "Clear step-by-step progress from idea to campus opening.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Safe & Compliant Campus",
    detail: "Facilities and records aligned with safety and board norms.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Reduced Setup Bottlenecks",
    detail: "Fewer last-minute documentation or compliance surprises.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Strong Parent Confidence",
    detail: "A credible, well-prepared school from its first session.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "New Schools",
    date: "Oct 25, 2026",
    title: "How to Plan a New School Step by Step",
    description:
      "Essential feasibility, site, and planning steps before opening a new school.",
    link: "/blogs/blog10",
  },
  {
    image: blog2,
    category: "New Schools",
    date: "Nov 15, 2026",
    title: "School Safety, Labs & Infrastructure Norms",
    description:
      "Key campus facilities and safety standards schools should prepare early.",
    link: "/blogs/blog11",
  },
  {
    image: blog3,
    category: "New Schools",
    date: "Dec 03, 2026",
    title: "Preparing Documents & Launching Admissions",
    description:
      "Practical checklist for records, staffing, and smooth school opening.",
    link: "/blogs/blog12",
  },
];

function NewSchools() {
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

  const revCls = (key) => `ses-ns-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-ns-page">
      <Helmet>
        <html lang="en" />
        <title>
          New School Setup &amp; Board Readiness | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Complete guidance for starting a new school in Bihar and India by Shreepati Educational Services. Support with site feasibility, statutory documents, campus safety, NOC and board readiness, and school launch."
        />
        <meta
          name="keywords"
          content="how to start a new school, new school setup consultancy, school NOC and recognition guidance, CBSE and state board school setup, school safety and infrastructure norms, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="New Schools Setup Guidance | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Step-by-step guidance for starting a new school, covering feasibility, statutory documentation, campus readiness, and opening."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(newSchoolSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-ns-section">
        <div className="ses-ns-ambient ses-ns-ambient-one" aria-hidden="true" />
        <div className="ses-ns-ambient ses-ns-ambient-two" aria-hidden="true" />

        <div className="ses-ns-wrap">
          <header data-rev="top" className={`ses-ns-banner ${revCls("top")}`}>
            <div className="ses-ns-banner-left">
              <span className="ses-ns-eyebrow">Service 04 · School Launch &amp; Norms</span>
              <h1 className="ses-ns-heading">
                New <span>Schools</span>
              </h1>
              <p className="ses-ns-lead">
                Starting a new school involves local demand evaluation, legal and
                land documentation, safe and compliant campus infrastructure, and
                structured launch planning. Clear preparation helps promoters
                open smoothly and build trust with families from day one.
              </p>
            </div>

            <div className="ses-ns-stats-strip">
              <div className="ses-ns-stat-box">
                <strong>05</strong>
                <span>Launch Stages</span>
              </div>
              <div className="ses-ns-stat-box">
                <strong>06</strong>
                <span>Key Records</span>
              </div>
              <div className="ses-ns-stat-box">
                <strong>03</strong>
                <span>Board Tracks</span>
              </div>
            </div>
          </header>

          <div
            data-rev="approach"
            className={`ses-ns-approach-card ${revCls("approach")}`}
          >
            <span className="ses-ns-card-shine" aria-hidden="true" />
            <span className="ses-ns-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we help school promoters and
              trusts plan and launch new schools with practical structure. We
              focus on early feasibility, complete documentation, safety and
              facility readiness, and smooth operational rollout.
            </p>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-what" className={`ses-ns-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-ns-eyebrow">School Launch Roadmap</span>
                <h2 className="ses-ns-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Five stages guiding new schools from site assessment to campus
                  opening.
                </p>
              </div>

              <div
                className="ses-ns-stage-tabs"
                role="tablist"
                aria-label="Filter new school setup stages"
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
              className={`ses-ns-grid-2 ${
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
                  className={`ses-ns-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-ns-card-shine" aria-hidden="true" />

                  <div className="ses-ns-card-head">
                    <span className="ses-ns-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-ns-chip">{step.tag}</span>
                  </div>

                  <div className="ses-ns-card-body">
                    <div className="ses-ns-icon-tile">{step.icon}</div>
                    <div className="ses-ns-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-ns-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-boards" className={`ses-ns-sec-head ${revCls("h-boards")}`}>
              <div>
                <span className="ses-ns-eyebrow">Board &amp; Norm Alignment</span>
                <h2 className="ses-ns-sub-heading">
                  School Boards &amp; Norms We <span>Align With</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Guidance aligned with central, state, and regional school
                  infrastructure and documentation expectations.
                </p>
              </div>
            </div>

            <div
              data-rev="boards-box"
              className={`ses-ns-boards-card ${revCls("boards-box")}`}
            >
              <span className="ses-ns-card-shine" aria-hidden="true" />
              <div className="ses-ns-boards-grid">
                {boardsList.map((board, idx) => (
                  <div
                    key={`${board.name}-${idx}`}
                    className="ses-ns-board-item"
                  >
                    <img
                      src={board.src}
                      alt={`${board.name} emblem for Shreepati Educational Services new school guidance`}
                      className="ses-ns-board-logo"
                    />
                    <span>{board.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-why" className={`ses-ns-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-ns-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-ns-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Structured planning and practical support built around real
                  school setup requirements.
                </p>
              </div>
            </div>

            <div className="ses-ns-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 4) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-ns-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-ns-card-shine" aria-hidden="true" />

                  <div className="ses-ns-card-head">
                    <span className="ses-ns-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-ns-chip">SES Advantage</span>
                  </div>

                  <div className="ses-ns-card-body">
                    <div className="ses-ns-icon-tile">{item.icon}</div>
                    <div className="ses-ns-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-proc" className={`ses-ns-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-ns-eyebrow">Workflow Overview</span>
                <h2 className="ses-ns-sub-heading">
                  Our New School <span>Process</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Visual overview of how feasibility, statutory records, campus
                  readiness, and launch connect.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-ns-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-ns-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services new school establishment and compliance workflow"
              />
            </div>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-docs" className={`ses-ns-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-ns-eyebrow">Preparation Guide</span>
                <h2 className="ses-ns-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Key records and planning items to prepare when setting up a
                  new school.
                </p>
              </div>
            </div>

            <div className="ses-ns-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-ns-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-ns-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-ns-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <div
              data-rev="readiness-box"
              className={`ses-ns-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-ns-readiness-top">
                <span className="ses-ns-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>School Setup &amp; Opening Key Points</h3>
              </div>
              <ul className="ses-ns-readiness-list">
                {schoolReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-out" className={`ses-ns-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-ns-eyebrow">Institutional Impact</span>
                <h2 className="ses-ns-sub-heading">
                  Outcomes of New Schools <span>Setup</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Key benefits achieved when a new school is planned and opened
                  with clear structure.
                </p>
              </div>
            </div>

            <div className="ses-ns-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-ns-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-ns-card-shine" aria-hidden="true" />
                  <div className="ses-ns-icon-tile ses-ns-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="ses-ns-block">
            <div data-rev="h-blogs" className={`ses-ns-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-ns-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-ns-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-ns-sec-desc">
                  Articles on new school planning, safety and campus norms, and
                  launch readiness.
                </p>
              </div>
            </div>

            <div className="ses-ns-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-ns-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-ns-card-shine" aria-hidden="true" />

                  <div className="ses-ns-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services new school setup guidance`}
                      className="ses-ns-blog-img"
                    />
                    <span className="ses-ns-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-ns-blog-body">
                    <div className="ses-ns-blog-meta">
                      <span className="ses-ns-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-ns-blog-foot">
                      <a href={blog.link} className="ses-ns-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-ns-arrow" />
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
        .ses-ns-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-ns-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-ns-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesNsFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-ns-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-ns-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesNsFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesNsPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-ns-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-ns-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-ns-banner-left {
          max-width: 740px;
        }

        .ses-ns-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-ns-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-ns-heading span,
        .ses-ns-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-ns-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-ns-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-ns-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-ns-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-ns-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-ns-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-ns-approach-card {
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

        .ses-ns-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-ns-approach-badge {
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

        .ses-ns-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-ns-block {
          margin-top: 84px;
        }

        .ses-ns-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-ns-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-ns-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-ns-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-ns-stage-tabs button {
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

        .ses-ns-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-ns-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-ns-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-ns-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-ns-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-ns-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-ns-card {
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

        .ses-ns-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-ns-card-shine {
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

        .ses-ns-card:hover .ses-ns-card-shine,
        .ses-ns-approach-card:hover .ses-ns-card-shine,
        .ses-ns-boards-card:hover .ses-ns-card-shine,
        .ses-ns-outcome-card:hover .ses-ns-card-shine,
        .ses-ns-process-card:hover .ses-ns-card-shine,
        .ses-ns-blog-card:hover .ses-ns-card-shine {
          left: 145%;
        }

        .ses-ns-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-ns-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-ns-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-ns-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-ns-icon-tile {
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

        .ses-ns-icon-center {
          margin: 0 auto 14px;
        }

        .ses-ns-card:hover .ses-ns-icon-tile,
        .ses-ns-outcome-card:hover .ses-ns-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-ns-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ns-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-ns-deliverable-pill {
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

        .ses-ns-boards-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%);
          border-radius: 20px;
          padding: 32px 26px;
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          transition: transform 0.32s ease, box-shadow 0.32s ease;
        }

        .ses-ns-boards-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.14);
        }

        .ses-ns-boards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          align-items: center;
        }

        .ses-ns-board-item {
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

        .ses-ns-board-item:hover {
          transform: translateY(-5px) scale(1.03);
          background: #fff;
          box-shadow: 0 12px 24px rgba(255, 102, 0, 0.16);
        }

        .ses-ns-board-logo {
          width: 124px;
          height: 76px;
          object-fit: contain;
          display: block;
          transition: transform 0.3s ease;
        }

        .ses-ns-board-item:hover .ses-ns-board-logo {
          transform: scale(1.06);
        }

        .ses-ns-board-item span {
          font-size: 0.82rem;
          font-weight: 700;
          color: #8f2d19;
        }

        .ses-ns-process-card {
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

        .ses-ns-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-ns-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-ns-doc-card {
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

        .ses-ns-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-ns-doc-ico {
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

        .ses-ns-doc-card:hover .ses-ns-doc-ico {
          transform: scale(1.08);
        }

        .ses-ns-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ns-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-ns-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-ns-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-ns-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-ns-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-ns-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-ns-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-ns-outcome-card {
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

        .ses-ns-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-ns-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-ns-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-ns-blog-card {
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

        .ses-ns-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-ns-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-ns-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ns-blog-card:hover .ses-ns-blog-img {
          transform: scale(1.08);
        }

        .ses-ns-blog-cat-badge {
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
          animation: sesNsPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-ns-blog-card:hover .ses-ns-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-ns-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-ns-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-ns-blog-date {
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

        .ses-ns-blog-card:hover .ses-ns-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-ns-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-ns-blog-card:hover .ses-ns-blog-body h3 {
          color: #D32F2F;
        }

        .ses-ns-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-ns-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-ns-link-btn {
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

        .ses-ns-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-ns-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-ns-link-btn:hover .ses-ns-arrow {
          transform: translateX(4px);
        }

        .ses-ns-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ns-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-ns-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-ns-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-ns-section {
            padding: 84px 16px 72px;
          }

          .ses-ns-grid-2,
          .ses-ns-grid-3,
          .ses-ns-grid-4,
          .ses-ns-readiness-list,
          .ses-ns-boards-grid {
            grid-template-columns: 1fr;
          }

          .ses-ns-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default NewSchools;