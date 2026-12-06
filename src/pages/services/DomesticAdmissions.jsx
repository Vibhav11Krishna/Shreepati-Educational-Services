import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "../../mobile/components/Footer";
import Navbar from "../../mobile/components/Navbar";
import processImg from "../../assets/Admission.png";
import blog1 from "../../assets/Course.jpg";
import blog2 from "../../assets/Counseling.jpg";
import blog3 from "../../assets/Decisions.jpg";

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

const domesticAdmissionsSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Domestic Admission Counseling & Career Guidance",
  provider: {
    "@type": "Organization",
    name: "Shreepati Educational Services",
  },
  areaServed: ["Bihar", "India"],
  serviceType:
    "Domestic college and course selection counseling, admission application assistance, entrance exam and career mentorship, document readiness guidance, and parent-student counseling",
};

const steps = [
  {
    key: "course-guidance",
    icon: <FaChalkboardTeacher size={24} />,
    title: "Course & College Guidance",
    tag: "Stage 01 · Selection",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Help students identify suitable courses and institutions across India based on interests, aptitude, and career goals.",
    deliverable: "Course & College Shortlist",
  },
  {
    key: "application",
    icon: <FaFileAlt size={24} />,
    title: "Application Assistance",
    tag: "Stage 02 · Applications",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Support students with admission forms, preference filling, required certificates, and key counseling deadlines.",
    deliverable: "Form & Deadline Tracker",
  },
  {
    key: "career-planning",
    icon: <FaUniversity size={24} />,
    title: "Career Planning & Mentorship",
    tag: "Stage 03 · Career Path",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Advise students on long-term career pathways, skill building, and emerging academic options.",
    deliverable: "Career & Skill Roadmap",
  },
  {
    key: "exam-strategy",
    icon: <FaLightbulb size={24} />,
    title: "Exam & Admission Strategy",
    tag: "Stage 04 · Strategy",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Share structured preparation timelines, counseling round tips, and realistic college admission planning.",
    deliverable: "Counseling & Cutoff Strategy",
  },
  {
    key: "parent-support",
    icon: <FaTools size={24} />,
    title: "Parent & Student Support",
    tag: "Stage 05 · Alignment",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "Conduct clear counseling sessions for students and practical guidance for parents to decide together.",
    deliverable: "Joint Student-Parent Decision Plan",
  },
];

const benefits = [
  {
    icon: <FaCheckCircle size={22} />,
    title: "Experienced Counsellors",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
    description:
      "Guidance from advisors familiar with Indian universities, courses, and admission counseling steps.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Personalized Approach",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Tailored advice shaped around each student's aptitude, academic background, and goals.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "End-to-End Support",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
    description:
      "From course exploration to final admission reporting, SES supports students through each stage.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Trusted Network",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
    description:
      "Broad familiarity with colleges and academic programs across states and streams.",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Proven Track Record",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
    description:
      "Consistent support helping students and families make confident academic choices.",
  },
];

const documentChecklist = [
  { title: "Scorecard", detail: "Entrance or qualifying exam scorecards (such as JEE, NEET, or CUET)" },
  { title: "Preference List", detail: "Ordered list of preferred courses and colleges" },
  { title: "Category Certificate", detail: "Valid category, reservation, or EWS certificate if applicable" },
  { title: "Transfer Certificate", detail: "Leaving or transfer certificate from previous institution" },
  { title: "Migration Certificate", detail: "Board or university migration record where required" },
  { title: "Gap Affidavit", detail: "Supporting gap declaration or affidavit if applicable" },
];

const counselingReadinessPoints = [
  "Compare program curriculum, fee structure, location, and eligibility rules before locking choices",
  "Keep scorecards, identity proofs, and category or transfer certificates ready well before counseling dates",
  "Order college and branch preferences thoughtfully across realistic, target, and backup options",
  "Track counseling schedules, seat lock deadlines, and physical reporting rules closely",
];

const outcomes = [
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Right Course & College Selection",
    detail: "Choices matched to aptitude, budget, and goals.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Stress-Free Admission Process",
    detail: "Clearer forms, documents, and round timelines.",
    color: "#E09600",
    cardBg: "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
  },
  {
    icon: <FaTools size={24} />,
    title: "Career-Oriented Guidance",
    detail: "Academic planning connected to future career paths.",
    color: "#D32F2F",
    cardBg: "linear-gradient(155deg, #fff2f2 0%, #ffd8d8 100%)",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Confident Family Decisions",
    detail: "Shared clarity for both students and parents.",
    color: "#FF6600",
    cardBg: "linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%)",
  },
];

const blogs = [
  {
    image: blog1,
    category: "Admission Counseling",
    date: "Nov 08, 2026",
    title: "Choosing The Right Course For Your Future",
    description:
      "How to select courses and colleges aligned with strengths and career goals.",
    link: "/blogs/blog22",
  },
  {
    image: blog2,
    category: "Admission Counseling",
    date: "Nov 27, 2026",
    title: "How Counseling Helps Students Decide",
    description:
      "Structured guidance to reduce admission confusion and build confidence.",
    link: "/blogs/blog23",
  },
  {
    image: blog3,
    category: "Admission Counseling",
    date: "Dec 05, 2026",
    title: "Making Informed Career & College Choices",
    description:
      "Practical steps for planning academic pathways with clarity and direction.",
    link: "/blogs/blog24",
  },
];

function DomesticAdmissions() {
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

  const revCls = (key) => `ses-da-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const visibleSteps =
    activeStage === "all"
      ? steps
      : steps.filter((step) => step.key === activeStage);

  return (
    <div ref={sectionRef} className="ses-da-page">
      <Helmet>
        <html lang="en" />
        <title>
          Domestic Admission Counseling &amp; Career Guidance | Shreepati Educational Services
        </title>
        <meta
          name="description"
          content="Domestic admission counseling and career guidance across India by Shreepati Educational Services. Support with course and college shortlisting, application forms, exam and counseling strategy, and student-parent mentorship."
        />
        <meta
          name="keywords"
          content="domestic admission counseling India, college and course guidance, career counseling after 12th, admission application assistance, entrance exam and counseling strategy, Shreepati Educational Services"
        />
        <meta
          property="og:title"
          content="Domestic Admission Counseling | Shreepati Educational Services"
        />
        <meta
          property="og:description"
          content="Personalized domestic college counseling, course selection, application support, and career mentorship across India."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(domesticAdmissionsSchema)}</script>
      </Helmet>

      <Navbar />

      <section className="ses-da-section">
        <div className="ses-da-ambient ses-da-ambient-one" aria-hidden="true" />
        <div className="ses-da-ambient ses-da-ambient-two" aria-hidden="true" />

        <div className="ses-da-wrap">
          {/* Header Banner */}
          <header data-rev="top" className={`ses-da-banner ${revCls("top")}`}>
            <div className="ses-da-banner-left">
              <span className="ses-da-eyebrow">Service 08 · India Admissions &amp; Mentorship</span>
              <h1 className="ses-da-heading">
                Domestic Admission <span>Counseling</span>
              </h1>
              <p className="ses-da-lead">
                Domestic admission counseling helps students across India choose
                suitable courses, colleges, and career paths. With wide program
                options and varying admission steps, students and parents often
                benefit from clear guidance on eligibility, shortlisting, and
                timelines.
              </p>
            </div>

            <div className="ses-da-stats-strip">
              <div className="ses-da-stat-box">
                <strong>05</strong>
                <span>Counseling Stages</span>
              </div>
              <div className="ses-da-stat-box">
                <strong>06</strong>
                <span>Key Records</span>
              </div>
              <div className="ses-da-stat-box">
                <strong>05</strong>
                <span>SES Strengths</span>
              </div>
            </div>
          </header>

          {/* Approach Note Card */}
          <div
            data-rev="approach"
            className={`ses-da-approach-card ${revCls("approach")}`}
          >
            <span className="ses-da-card-shine" aria-hidden="true" />
            <span className="ses-da-approach-badge">SES Approach</span>
            <p>
              At Shreepati Educational Services, we offer structured counseling
              for students pursuing higher education in India. Our team guides
              course selection, college shortlisting, application steps, and
              career planning so students and families can move forward with
              clarity.
            </p>
          </div>

          {/* What We Do */}
          <div className="ses-da-block">
            <div data-rev="h-what" className={`ses-da-sec-head ${revCls("h-what")}`}>
              <div>
                <span className="ses-da-eyebrow">Counseling Roadmap</span>
                <h2 className="ses-da-sub-heading">
                  What We <span>Do</span>
                </h2>
                <p className="ses-da-sec-desc">
                  Five stages taking students from course discovery to confident
                  admission decisions.
                </p>
              </div>

              <div
                className="ses-da-stage-tabs"
                role="tablist"
                aria-label="Filter domestic admission counseling stages"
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
              className={`ses-da-grid-2 ${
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
                  className={`ses-da-card ${revCls(`step-${step.key}`)}`}
                >
                  <span className="ses-da-card-shine" aria-hidden="true" />

                  <div className="ses-da-card-head">
                    <span className="ses-da-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-da-chip">{step.tag}</span>
                  </div>

                  <div className="ses-da-card-body">
                    <div className="ses-da-icon-tile">{step.icon}</div>
                    <div className="ses-da-text-stack">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <span className="ses-da-deliverable-pill">
                        Key Focus: {step.deliverable}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Why Choose SES */}
          <div className="ses-da-block">
            <div data-rev="h-why" className={`ses-da-sec-head ${revCls("h-why")}`}>
              <div>
                <span className="ses-da-eyebrow">Value &amp; Expertise</span>
                <h2 className="ses-da-sub-heading">
                  Why Choose <span>SES</span>
                </h2>
                <p className="ses-da-sec-desc">
                  Personalized guidance, clear checklists, and ongoing support
                  for domestic admissions.
                </p>
              </div>
            </div>

            <div className="ses-da-grid-2">
              {benefits.map((item, idx) => (
                <article
                  key={item.title}
                  data-rev={`ben-${idx}`}
                  style={{
                    transitionDelay: `${(idx % 5) * 75}ms`,
                    "--accent": item.color,
                    "--card-bg": item.cardBg,
                  }}
                  className={`ses-da-card ${revCls(`ben-${idx}`)}`}
                >
                  <span className="ses-da-card-shine" aria-hidden="true" />

                  <div className="ses-da-card-head">
                    <span className="ses-da-num">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="ses-da-chip">SES Advantage</span>
                  </div>

                  <div className="ses-da-card-body">
                    <div className="ses-da-icon-tile">{item.icon}</div>
                    <div className="ses-da-text-stack">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Domestic Admission Counseling Process */}
          <div className="ses-da-block">
            <div data-rev="h-proc" className={`ses-da-sec-head ${revCls("h-proc")}`}>
              <div>
                <span className="ses-da-eyebrow">Workflow Overview</span>
                <h2 className="ses-da-sub-heading">
                  Our Domestic Admission Counseling <span>Process</span>
                </h2>
                <p className="ses-da-sec-desc">
                  Visual overview of how course mapping, college shortlisting,
                  applications, and counseling connect.
                </p>
              </div>
            </div>

            <div
              data-rev="proc-img"
              className={`ses-da-process-card ${revCls("proc-img")}`}
            >
              <span className="ses-da-card-shine" aria-hidden="true" />
              <img
                src={processImg}
                alt="Shreepati Educational Services domestic admission counseling and college selection workflow"
              />
            </div>
          </div>

          {/* Required Documentation Checklist */}
          <div className="ses-da-block">
            <div data-rev="h-docs" className={`ses-da-sec-head ${revCls("h-docs")}`}>
              <div>
                <span className="ses-da-eyebrow">Preparation Guide</span>
                <h2 className="ses-da-sub-heading">
                  Required Documentation <span>Checklist</span>
                </h2>
                <p className="ses-da-sec-desc">
                  Key scorecards, preferences, and certificates to organize for
                  domestic admission counseling.
                </p>
              </div>
            </div>

            <div className="ses-da-grid-3">
              {documentChecklist.map((doc, idx) => (
                <article
                  key={doc.title}
                  data-rev={`doc-${idx}`}
                  style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                  className={`ses-da-doc-card ${revCls(`doc-${idx}`)}`}
                >
                  <span className="ses-da-doc-ico">
                    <FaFileAlt size={18} />
                  </span>
                  <div className="ses-da-doc-copy">
                    <h4>{doc.title}</h4>
                    <p>{doc.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Readiness Box */}
            <div
              data-rev="readiness-box"
              className={`ses-da-readiness-card ${revCls("readiness-box")}`}
            >
              <div className="ses-da-readiness-top">
                <span className="ses-da-readiness-ico">
                  <FaClipboardCheck size={20} />
                </span>
                <h3>Admission Counseling Key Points</h3>
              </div>
              <ul className="ses-da-readiness-list">
                {counselingReadinessPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes of Domestic Counseling */}
          <div className="ses-da-block">
            <div data-rev="h-out" className={`ses-da-sec-head ${revCls("h-out")}`}>
              <div>
                <span className="ses-da-eyebrow">Student Impact</span>
                <h2 className="ses-da-sub-heading">
                  Outcomes of Domestic <span>Counseling</span>
                </h2>
                <p className="ses-da-sec-desc">
                  Key benefits students and parents gain from structured
                  admission counseling.
                </p>
              </div>
            </div>

            <div className="ses-da-grid-4">
              {outcomes.map((out, idx) => (
                <article
                  key={out.title}
                  data-rev={`out-${idx}`}
                  style={{
                    transitionDelay: `${idx * 75}ms`,
                    "--accent": out.color,
                    "--card-bg": out.cardBg,
                  }}
                  className={`ses-da-outcome-card ${revCls(`out-${idx}`)}`}
                >
                  <span className="ses-da-card-shine" aria-hidden="true" />
                  <div className="ses-da-icon-tile ses-da-icon-center">
                    {out.icon}
                  </div>
                  <h3>{out.title}</h3>
                  <p>{out.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Blogs */}
          <div className="ses-da-block">
            <div data-rev="h-blogs" className={`ses-da-sec-head ${revCls("h-blogs")}`}>
              <div>
                <span className="ses-da-eyebrow">Insights &amp; Guides</span>
                <h2 className="ses-da-sub-heading">
                  Latest <span>Blogs</span>
                </h2>
                <p className="ses-da-sec-desc">
                  Articles on course selection, admission counseling, and career
                  planning.
                </p>
              </div>
            </div>

            <div className="ses-da-grid-3">
              {blogs.map((blog, idx) => (
                <article
                  key={blog.title}
                  data-rev={`blog-${idx}`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`ses-da-blog-card ${revCls(`blog-${idx}`)}`}
                >
                  <span className="ses-da-card-shine" aria-hidden="true" />

                  <div className="ses-da-blog-img-box">
                    <img
                      src={blog.image}
                      alt={`${blog.title} - Shreepati Educational Services admission counseling guide`}
                      className="ses-da-blog-img"
                    />
                    <span className="ses-da-blog-cat-badge">{blog.category}</span>
                  </div>

                  <div className="ses-da-blog-body">
                    <div className="ses-da-blog-meta">
                      <span className="ses-da-blog-date">
                        <FaCalendarAlt size={12} />
                        <span>{blog.date}</span>
                      </span>
                    </div>

                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>

                    <div className="ses-da-blog-foot">
                      <a href={blog.link} className="ses-da-link-btn">
                        <span>Read More</span>
                        <FaArrowRight className="ses-da-arrow" />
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
        .ses-da-page {
          background: #fdf6f0;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-da-section {
          position: relative;
          padding: 108px 24px 92px;
          background: #fdf6f0;
        }

        .ses-da-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesDaFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-da-ambient-one {
          width: 340px;
          height: 340px;
          top: 60px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-da-ambient-two {
          width: 300px;
          height: 300px;
          top: 52%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesDaFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        @keyframes sesDaPulseBadge {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.18);
          }
          50% {
            box-shadow: 0 6px 18px rgba(255, 102, 0, 0.34);
          }
        }

        .ses-da-wrap {
          position: relative;
          z-index: 1;
          max-width: 1260px;
          margin: 0 auto;
        }

        .ses-da-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 28px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 28px;
        }

        .ses-da-banner-left {
          max-width: 740px;
        }

        .ses-da-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-da-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-da-heading span,
        .ses-da-sub-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-da-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-da-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-da-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-da-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-da-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.45rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-da-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-da-approach-card {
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

        .ses-da-approach-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(255, 102, 0, 0.14);
        }

        .ses-da-approach-badge {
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

        .ses-da-approach-card p {
          margin: 0;
          font-size: 0.98rem;
          line-height: 1.7;
          color: #3a3a3a;
        }

        .ses-da-block {
          margin-top: 84px;
        }

        .ses-da-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
        }

        .ses-da-sub-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1c1c1c;
          line-height: 1.2;
        }

        .ses-da-sec-desc {
          margin: 8px 0 0;
          font-size: 0.96rem;
          line-height: 1.65;
          color: #555;
        }

        .ses-da-stage-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ses-da-stage-tabs button {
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

        .ses-da-stage-tabs button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #ffece0;
          transform: translateY(-2px);
        }

        .ses-da-stage-tabs button.is-selected {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-da-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .ses-da-grid-2.is-single {
          grid-template-columns: minmax(320px, 640px);
          justify-content: center;
        }

        .ses-da-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ses-da-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ses-da-card {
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

        .ses-da-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 24%, transparent);
        }

        .ses-da-card-shine {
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

        .ses-da-card:hover .ses-da-card-shine,
        .ses-da-approach-card:hover .ses-da-card-shine,
        .ses-da-outcome-card:hover .ses-da-card-shine,
        .ses-da-process-card:hover .ses-da-card-shine,
        .ses-da-blog-card:hover .ses-da-card-shine {
          left: 145%;
        }

        .ses-da-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ses-da-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-da-chip {
          font-size: 0.74rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid rgba(255, 102, 0, 0.18);
          padding: 4px 11px;
          border-radius: 999px;
        }

        .ses-da-card-body {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .ses-da-icon-tile {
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

        .ses-da-icon-center {
          margin: 0 auto 14px;
        }

        .ses-da-card:hover .ses-da-icon-tile,
        .ses-da-outcome-card:hover .ses-da-icon-tile {
          transform: scale(1.09) rotate(-6deg);
        }

        .ses-da-text-stack h3 {
          margin: 0 0 6px;
          font-size: 1.22rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-da-text-stack p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4c4c4c;
        }

        .ses-da-deliverable-pill {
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

        .ses-da-process-card {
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

        .ses-da-process-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 38px rgba(255, 102, 0, 0.15);
        }

        .ses-da-process-card img {
          width: 100%;
          max-width: 900px;
          height: auto;
          border-radius: 14px;
          display: block;
          margin: 0 auto;
        }

        .ses-da-doc-card {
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

        .ses-da-doc-card:hover {
          transform: translateY(-5px) translateX(2px);
          border-color: #FF6600;
          box-shadow: 0 16px 30px rgba(255, 102, 0, 0.15);
        }

        .ses-da-doc-ico {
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

        .ses-da-doc-card:hover .ses-da-doc-ico {
          transform: scale(1.08);
        }

        .ses-da-doc-copy h4 {
          margin: 0 0 3px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-da-doc-copy p {
          margin: 0;
          font-size: 0.88rem;
          color: #4c4c4c;
        }

        .ses-da-readiness-card {
          margin-top: 24px;
          background: linear-gradient(155deg, #fff5ec 0%, #ffe3ca 100%);
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          border-left: 5px solid #D32F2F;
          border-radius: 18px;
          padding: 22px 26px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ses-da-readiness-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.12);
        }

        .ses-da-readiness-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ses-da-readiness-ico {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(211, 47, 47, 0.12);
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ses-da-readiness-top h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-da-readiness-list {
          margin: 0;
          padding-left: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px 24px;
          color: #444;
          font-size: 0.92rem;
          line-height: 1.55;
        }

        .ses-da-outcome-card {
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

        .ses-da-outcome-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 38px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-da-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 1.12rem;
          font-weight: 700;
          color: #1f1f1f;
          line-height: 1.45;
        }

        .ses-da-outcome-card p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #4c4c4c;
        }

        .ses-da-blog-card {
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

        .ses-da-blog-card:hover {
          transform: translateY(-8px);
          border-color: #FF6600;
          box-shadow: 0 22px 42px rgba(255, 102, 0, 0.2);
        }

        .ses-da-blog-img-box {
          position: relative;
          overflow: hidden;
          height: 196px;
        }

        .ses-da-blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-da-blog-card:hover .ses-da-blog-img {
          transform: scale(1.08);
        }

        .ses-da-blog-cat-badge {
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
          animation: sesDaPulseBadge 3.2s ease-in-out infinite;
          transition: transform 0.28s ease;
        }

        .ses-da-blog-card:hover .ses-da-blog-cat-badge {
          transform: translateY(-2px) scale(1.03);
        }

        .ses-da-blog-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ses-da-blog-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .ses-da-blog-date {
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

        .ses-da-blog-card:hover .ses-da-blog-date {
          background: #fff;
          transform: translateX(3px);
        }

        .ses-da-blog-body h3 {
          margin: 0 0 8px;
          font-size: 1.18rem;
          font-weight: 700;
          color: #1f1f1f;
          transition: color 0.25s ease;
        }

        .ses-da-blog-card:hover .ses-da-blog-body h3 {
          color: #D32F2F;
        }

        .ses-da-blog-body p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #4c4c4c;
          flex: 1;
        }

        .ses-da-blog-foot {
          display: flex;
          justify-content: flex-end;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 102, 0, 0.25);
        }

        .ses-da-link-btn {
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

        .ses-da-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.28);
        }

        .ses-da-arrow {
          font-size: 0.78rem;
          transition: transform 0.25s ease;
        }

        .ses-da-link-btn:hover .ses-da-arrow {
          transform: translateX(4px);
        }

        .ses-da-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-da-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1024px) {
          .ses-da-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .ses-da-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 780px) {
          .ses-da-section {
            padding: 84px 16px 72px;
          }

          .ses-da-grid-2,
          .ses-da-grid-3,
          .ses-da-grid-4,
          .ses-da-readiness-list {
            grid-template-columns: 1fr;
          }

          .ses-da-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default DomesticAdmissions;