import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Overseas.png";
import blog1 from "../../assets/Abroad.jpg";
import blog2 from "../../assets/Selecting.jpg";
import blog3 from "../../assets/Visa.jpg";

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

const overseasAdmissionsSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Overseas Admissions & Student Visa Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Overseas university shortlisting, study abroad application and SOP/LOR documentation support, student visa guidance, scholarship and education loan information, and pre-departure orientation",
};

const steps = [
  {
    key: "shortlisting",
    icon: <FaChalkboardTeacher size={24} />,
    title: "University Shortlisting & Application Support",
    tag: "Stage 01 · Shortlisting",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Help students identify suitable universities and programs based on eligibility, academic background, and career goals.",
    deliverable: "Shortlisted Universities & Program List",
  },
  {
    key: "documentation",
    icon: <FaFileAlt size={24} />,
    title: "Documentation Assistance",
    tag: "Stage 02 · Applications",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Organize academic transcripts, recommendation letters, statements of purpose, and required application files.",
    deliverable: "Application & SOP/LOR Document Pack",
  },
  {
    key: "visa",
    icon: <FaUniversity size={24} />,
    title: "Visa Guidance & Compliance",
    tag: "Stage 03 · Visa Prep",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Assist with visa application preparation, interview readiness, and understanding immigration documentation norms.",
    deliverable: "Visa File & Interview Readiness Check",
  },
  {
    key: "funding",
    icon: <FaLightbulb size={24} />,
    title: "Scholarship & Financial Guidance",
    tag: "Stage 04 · Funding",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Share structured information on scholarships, education loans, and tuition/living cost planning for study abroad.",
    deliverable: "Funding & Cost Planning Overview",
  },
  {
    key: "pre-departure",
    icon: <FaTools size={24} />,
    title: "Pre-Departure & Orientation Support",
    tag: "Stage 05 · Departure",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Offer practical guidance on accommodation, travel planning, and adjusting to international academic and cultural life.",
    deliverable: "Pre-Departure & Arrival Checklist",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Experienced Overseas Consultants",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Guidance informed by admission workflows, visa documentation norms, and international program requirements.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Step-by-Step Guidance",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Structured support from initial university selection through pre-departure preparation.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Transparent & Reliable Process",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Clear timelines, document verification checks, and honest guidance at every milestone.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Global Network Connections",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Helpful institutional and resource connections to streamline overseas application steps.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Student-Focused Approach",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Personalized planning aligned with each student's academic profile, budget, and career goals.",
  },
];

const documentChecklist = [
  { title: "Transcripts", detail: "Certified marksheets and degree copies" },
  { title: "English Scores", detail: "Valid IELTS, TOEFL, or PTE results" },
  { title: "SOP", detail: "Statement of purpose on motivation and goals" },
  { title: "Bank Proof", detail: "Proof of funds for tuition and living costs" },
  { title: "LORs", detail: "Letters of recommendation from faculty or mentors" },
  { title: "Passport", detail: "Clear copies of a valid passport" },
];

const overseasReadinessPoints = [
  "Check test validity, application deadlines, and country-specific visa timelines early",
  "Ensure names, dates, and financial figures match across passports, transcripts, and bank records",
  "Prepare clear academic and career explanations ahead of university or visa interviews",
  "Review accommodation, health insurance, and travel essentials before departure",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Successful University Admission",
    detail: "Targeted applications matched to student goals.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Smooth Visa Approval",
    detail: "Organized documentation and interview preparation.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Global Exposure",
    detail: "Access to international campuses and diverse peers.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Career & Academic Growth",
    detail: "Strong global qualifications for long-term careers.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "Overseas Admissions",
    date: "Nov 02, 2026",
    title: "How To Study Abroad Step by Step",
    description:
      "Practical overview of international university applications and student visa steps.",
    link: "/blogs/blog16",
  },
  {
    image: blog2,
    category: "Overseas Admissions",
    date: "Nov 21, 2026",
    title: "Selecting The Right University",
    description:
      "How to evaluate programs, costs, and locations aligned with your career goals.",
    link: "/blogs/blog17",
  },
  {
    image: blog3,
    category: "Overseas Admissions",
    date: "Dec 05, 2026",
    title: "Visa Preparation & Documentation Tips",
    description:
      "Key steps for organizing financial proofs, forms, and interview readiness.",
    link: "/blogs/blog18",
  },
];

function OverseasAdmissions() {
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

  const revCls = (key) => `ses-oa-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-oa-page">
      <Helmet>
        <html lang="en" />
        <title>
          Overseas Admissions &amp; Student Visa Guidance | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Study abroad admissions and student visa guidance by Shreepati Educational Services. Support with university shortlisting, SOP/LOR and transcript documentation, financial/scholarship info, visa prep, and pre-departure orientation."
        />
        <meta
          name="keywords"
          content="overseas admissions consultancy, study abroad guidance, student visa assistance, university shortlisting abroad, SOP LOR transcript preparation, study abroad scholarships and loans, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Overseas Admissions & Visa Guidance | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Step-by-step study abroad guidance covering university selection, application documents, student visa readiness, and pre-departure support."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(overseasAdmissionsSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-oa-section">
        <div className="ses-oa-ambient ses-oa-ambient-one" aria-hidden="true" />
        <div className="ses-oa-ambient ses-oa-ambient-two" aria-hidden="true" />

        <div className="ses-oa-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-oa-banner ${revCls("top")}`}>
            <div className="ses-oa-banner-left">
              <span className="ses-oa-eyebrow">Service 06 · Study Abroad &amp; Visa Prep</span>
              <h1 className="ses-oa-heading">
                Overseas Admissions &amp; <span>Visa</span>
              </h1>
              <p className="ses-oa-lead">
                Overseas education opens opportunities for academic growth,
                international exposure, and career advancement. Applying to
                foreign universities and securing student visas involves
                careful shortlisting, documentation, financial planning, and
                immigration compliance.
              </p>
            </div>

            <div className="ses-oa-stats-strip">
              <div className="ses-oa-stat-box">
                <strong>05</strong>
                <span>Admission Stages</span>
              </div>
              <div className="ses-oa-stat-box">
                <strong>06</strong>
                <span>Core Documents</span>
              </div>
              <div className="ses-oa-stat-box">
                <strong>05</strong>
                <span>SES Strengths</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-oa-approach-card ${revCls("approach")}`}
          >
            <span className="ses-oa-card-shine" aria-hidden="true" />
            <span className="ses-oa-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we provide structured guidance
              for overseas admissions and visa applications. Our team supports
              students and families from shortlisting universities and preparing
              documents to visa readiness and pre-departure planning with
              clarity and care.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-oa-block">
            <div data-rev="h-what" className={`ses-oa-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-oa-eyebrow">Study Abroad Roadmap</span>
                <h2 className="ses-oa-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-oa-sec-desc">
                  Five stages guiding students from university shortlisting to
                  pre-departure readiness.
                </p>
              </div>

              <div
                className="ses-oa-stage-tabs"
                role="tablist"
                aria-label="Filter overseas admission stages"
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
              className={`ses-oa-grid-2 ${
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
                  className={`ses-oa-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-oa-card-shine" aria-hidden="true" />

                  <div className="ses-oa-card-head">
                    <span className="ses-oa-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-oa-chip">{step.tag}</span>
                  </div>

                  <div className="ses-oa-card-body">
                    <div className="ses-oa-icon-tile">{step.icon}</div>
                    <div className="ses-oa-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-oa-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-oa-block">
            <div data-rev="h-why" className={`ses-oa-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-oa-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-oa-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-oa-sec-desc">
                  Organized support, transparent checks, and student-focused
                  guidance for study abroad plans.
                </p>
              </div>
            </div>

            <div className="ses-oa-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-oa-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-oa-card-shine" aria-hidden="true" />

                  <div className="ses-oa-card-head">
                    <span className="ses-oa-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-oa-chip">SES Advantage</span>
                  </div>

                  <div className="ses-oa-card-body">
                    <div className="ses-oa-icon-tile">{item.icon}</div>
                    <div className="ses-oa-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Overseas Admission Process */}
          <div className="ses-oa-block">
            <div data-rev="h-proc" className={`ses-oa-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-oa-eyebrow">Workflow Overview</span>
                <h2 className="ses-oa-sub-heading">
                  Our Overseas Admission <span>Process</span>
                </h2>
                <p className="ses-oa-sec-desc">
                  Visual overview of how university selection, application
                  records, visa preparation, and departure connect.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-oa-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-oa-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services overseas university admission and student visa workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-oa-block">
            <div data-rev="h-docs" className={`ses-oa-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-oa-eyebrow">Preparation Guide</span>
                <h2 className="ses-oa-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-oa-sec-desc">
                  Essential academic, financial, and identity documents to prepare
                  for overseas applications and visa steps.
                </p>
              </div>
            </div>

            <div className="ses-oa-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-oa-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-oa-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-oa-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-oa-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-oa-readiness-top">
                <span className="ses-oa-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Study Abroad &amp; Visa Readiness Key Points</h3>
              </div>
              <ul className="ses-oa-readiness-list">
                {overseasReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Overseas Admission */}
          <div className="ses-oa-block">
            <div data-rev="h-out" className={`ses-oa-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-oa-eyebrow">Student Impact</span>
                <h2 className="ses-oa-sub-heading">
                  Outcomes of Overseas <span>Admission</span>
                </h2>
                <p className="ses-oa-sec-desc">
                  Key benefits achieved through structured study abroad and visa
                  preparation.
                </p>
              </div>
            </div>

            <div className="ses-oa-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-oa-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-oa-card-shine" aria-hidden="true" />
                  <div className="ses-oa-icon-tile ses-oa-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-oa-block">
            <div data-rev="h-blogs" className={`ses-oa-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-oa-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-oa-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-oa-sec-desc">
                  Articles on studying abroad, choosing universities, and visa
                  preparation.
                </p>
              </div>
            </div>

            <div className="ses-oa-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-oa-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-oa-card-shine" aria-hidden="true" />

                  <div className="ses-oa-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services overseas admissions guide`}
                      className="ses-oa-blog-img"
                    />
                    <span className="ses-oa-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-oa-blog-body">
                    <div className="ses-oa-blog-meta">
                      <span className="ses-oa-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-oa-blog-foot">
                      <a href={blog.link} className="ses-oa-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-oa-arrow" />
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
        .ses-oa-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-oa-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-oa-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesOaFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-oa-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-oa-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesOaFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesOaPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-oa-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-oa-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-oa-banner-left {
          max-width: 740px;
        }

        .ses-oa-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-oa-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-oa-heading span,
        .ses-oa-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-oa-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-oa-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-oa-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-oa-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-oa-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-oa-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-oa-approach-card {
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

        .ses-oa-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-oa-approach-badge {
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

        .ses-oa-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-oa-block {
          margin-top: 84px;
        }

        .ses-oa-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-oa-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-oa-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-oa-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-oa-stage-tabs button {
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

        .ses-oa-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-oa-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-oa-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-oa-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-oa-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-oa-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-oa-card {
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

        .ses-oa-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-oa-card-shine {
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

        .ses-oa-card:hover .ses-oa-card-shine,
        .ses-oa-approach-card:hover .ses-oa-card-shine,
        .ses-oa-outcome-card:hover .ses-oa-card-shine,
        .ses-oa-process-card:hover .ses-oa-card-shine,
        .ses-oa-blog-card:hover .ses-oa-card-shine {
          left: 145%;
        }

        .ses-oa-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-oa-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-oa-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-oa-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-oa-icon-tile {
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

        .ses-oa-icon-center {
          margin: 0 auto 14px;
        }

        .ses-oa-card:hover .ses-oa-icon-tile,
        .ses-oa-outcome-card:hover .ses-oa-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-oa-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-oa-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-oa-deliverable-pill {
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

        .ses-oa-process-card {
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

        .ses-oa-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-oa-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-oa-doc-card {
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

        .ses-oa-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-oa-doc-ico {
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

        .ses-oa-doc-card:hover .ses-oa-doc-ico {
          transform: scale(1.08);
        }

        .ses-oa-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-oa-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-oa-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-oa-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-oa-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-oa-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-oa-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-oa-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-oa-outcome-card {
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

        .ses-oa-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-oa-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-oa-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-oa-blog-card {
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

        .ses-oa-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-oa-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-oa-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-oa-blog-card:hover .ses-oa-blog-img {
          transform: scale(1.08);
        }

        .ses-oa-blog-cat-badge {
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
          animation: sesOaPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-oa-blog-card:hover .ses-oa-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-oa-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-oa-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-oa-blog-date {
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

        .ses-oa-blog-card:hover .ses-oa-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-oa-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-oa-blog-card:hover .ses-oa-blog-body h3 {
          color: #D32F2F;
        }

        .ses-oa-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-oa-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-oa-link-btn {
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

        .ses-oa-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-oa-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-oa-link-btn:hover .ses-oa-arrow {
          transform: translateX(4px);
        }

        .ses-oa-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-oa-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-oa-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-oa-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-oa-section {
            padding: 84px 16px 72px;
          }

          .ses-oa-grid-2,
          .ses-oa-grid-3,
          .ses-oa-grid-4,
          .ses-oa-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-oa-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default OverseasAdmissions;