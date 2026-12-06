import React, { useEffect, useRef, useState } from "react";
import Logo from "../assets/logo.jpg";
import Founder from "../assets/founder.jpg";
import {
  FaUserTie,
  FaUniversity,
  FaBullseye,
  FaEye,
  FaHandshake,
  FaAward,
  FaProjectDiagram,
  FaUsers,
  FaCheckCircle,
  FaChartLine,
} from "react-icons/fa";

function About() {
  const sectionRef = useRef(null);
  const [visibleIds, setVisibleIds] = useState({});
  const [langMode, setLangMode] = useState("both");
  const [activePillar, setActivePillar] = useState("Mission");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-reveal");
            if (id) {
              setVisibleIds((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-reveal]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const revealClass = (id) => `about-reveal ${visibleIds[id] ? "is-visible" : ""}`;

  const showEn = langMode === "both" || langMode === "en";
  const showHi = langMode === "both" || langMode === "hi";

  const strengths = [
    {
      icon: <FaAward />,
      title: "Proven Leadership",
      text: "20+ years of leadership experience in education consultancy and institutional development.",
    },
    {
      icon: <FaProjectDiagram />,
      title: "End-to-End Support",
      text: "From concept, DPR, infrastructure, approvals to admissions — complete lifecycle consultancy.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Regulatory Expertise",
      text: "Strong expertise in UGC, Nursing, Paramedical, Pharmacy, ITI, Polytechnic & Management institutions.",
    },
    {
      icon: <FaUsers />,
      title: "Trusted by Institutions",
      text: "Partnered with multiple institutions for accreditation, recognition, and operational setup.",
    },
    {
      icon: <FaHandshake />,
      title: "Ethical Partnership",
      text: "Transparent process, ethical guidance, and a long-term partnership approach.",
    },
    {
      icon: <FaChartLine />,
      title: "Sustainable Growth",
      text: "Structured methodology ensuring compliance, sustainability, and long-term academic success.",
    },
  ];

  const pillars = [
    {
      title: "Mission",
      icon: <FaBullseye />,
      accent: "#FF6600",
      glow: "rgba(255, 102, 0, 0.25)",
      text: "To empower students with practical knowledge and human values, fostering confidence and curiosity that lead to success in every aspect of life.",
    },
    {
      title: "Vision",
      icon: <FaEye />,
      accent: "#D32F2F",
      glow: "rgba(211, 47, 47, 0.25)",
      text: "To become a leading educational institute known for academic excellence, innovation, and shaping responsible global citizens.",
    },
    {
      title: "Values",
      icon: <FaHandshake />,
      accent: "#2E7D32",
      glow: "rgba(46, 125, 50, 0.25)",
      text: "Integrity, empathy, perseverance, and creativity — these are the guiding principles that drive our every decision and inspire every learner.",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="ses-v2-section">
      <div className="ses-v2-inner">
        {/* Top Header + Language Switcher */}
        <div data-reveal="header" className={`ses-v2-top ${revealClass("header")}`}>
          <div>
            <p className="ses-v2-eyebrow">Shreepati Educational Services</p>
            <h2 className="ses-v2-heading">
              About <span>Us</span>
            </h2>
          </div>

          <div className="lang-toggle" role="group" aria-label="Language view">
            <button
              type="button"
              className={langMode === "both" ? "active" : ""}
              onClick={() => setLangMode("both")}
            >
              Both
            </button>
            <button
              type="button"
              className={langMode === "en" ? "active" : ""}
              onClick={() => setLangMode("en")}
            >
              English
            </button>
            <button
              type="button"
              className={langMode === "hi" ? "active" : ""}
              onClick={() => setLangMode("hi")}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Block 1: Brand Overview Card */}
        <article
          data-reveal="overview"
          className={`ses-v2-panel overview-panel ${revealClass("overview")}`}
        >
          <div className="overview-brand-side">
            <div className="overview-logo-box">
              <img src={Logo} alt="Shreepati Logo" />
            </div>
            <h3>Shreepati Educational Services</h3>
            <span className="ses-tag">Academic & Institutional Advisory</span>
          </div>

          <div className={`overview-copy-grid ${langMode !== "both" ? "single-col" : ""}`}>
            {showEn && (
              <div className="copy-col">
                <span className="col-label">English</span>
                <p>
                  Shreepati Educational Services (SES) delivers a platform to source
                  academics where education flows like a river. Educational
                  institutions play a vital role in promoting education, making it
                  more accessible, and fostering social awareness and change.
                  <br />
                  <br />
                  This enterprise is led by a twenty-year experienced individual,
                  Mr. Jayant Krishna — a senior procurement professional with a
                  complete understanding of man-management, policy-making, liaison
                  with corporate, semi-government, and government organizations,
                  commissioning, and operational handling. He has strong expertise
                  in institutional development and implementing strategic growth
                  initiatives.
                </p>
              </div>
            )}

            {showHi && (
              <div className="copy-col hindi-col">
                <span className="col-label hi-label">हिंदी</span>
                <p className="hi-para">
                  श्रीपति एजुकेशनल सर्विसेज़ (SES) शिक्षा के क्षेत्र में काम करने
                  वाले लोगों को एक ऐसा प्लेटफॉर्म देता है, जहाँ शिक्षा एक नदी की तरह
                  बहती है। एजुकेशनल इंस्टीट्यूशंस शिक्षा को बढ़ावा देने में अहम
                  भूमिका निभाते हैं, जिसमें इसे ज़्यादा सुलभ बनाना, सामाजिक जागरूकता
                  और बदलाव लाना शामिल है।
                  <br />
                  <br />
                  इस एंटरप्राइज का नेतृत्व बीस वर्षों के अनुभवी व्यक्ति श्री जयंत
                  कृष्ण द्वारा किया जा रहा है। वे एक सीनियर प्रोक्योरमेंट प्रोफेशनल
                  हैं, जिन्हें मैन-मैनेजमेंट, पॉलिसी निर्माण, कॉर्पोरेट,
                  सेमी-गवर्नमेंट और सरकारी संस्थानों के साथ तालमेल, कमीशनिंग, और
                  ऑपरेशनल हैंडलिंग की पूरी समझ है। संस्थान विकास और रणनीति के
                  कार्यान्वयन में उनकी गहरी विशेषज्ञता है।
                </p>
              </div>
            )}
          </div>
        </article>

        {/* Block 2: Consultancy Scope & Experience */}
        <article
          data-reveal="scope"
          className={`ses-v2-panel ${revealClass("scope")}`}
        >
          <div className="panel-top-bar">
            <span className="panel-pill">Consultancy & Accreditation</span>
            <span className="panel-meta">Est. 2023 • 5+ Years Domain Advisory</span>
          </div>

          <div className={`scope-grid ${langMode !== "both" ? "single-col" : ""}`}>
            {showEn && (
              <div className="copy-col">
                <span className="col-label">English</span>
                <p>
                  However the corporation of SES is with 2023 but the professional
                  consultancy services have been for more than last five years
                  particularly in education domain. We have been acting as
                  consultant to our high level educational institution for their
                  establishment and accreditation for the last five years. We have
                  provided our services as chief consultant to health education
                  (Nursing,Paramedical & Pharmacy) institutions from grassroots
                  idea to final establishment with apex level accreditation. This
                  consultancy starts from infrastructures development to final
                  accreditation and reaching up to mobilization of students and
                  ends with admission. In the same sequence we have successfully
                  performed the responsibility of chief advisor and guide for the
                  establishment and validation work of each level for the
                  management institutions of higher education for the courses BBA,
                  MBA, BCA, and MCA & PGDM.
                </p>
                <p>
                  We have handled the initial operations and management of each
                  stage of phased process of establishment and recognition of both
                  of state government as well as central government schools.
                </p>
                <p>
                  SES has accomplished DPR (Detailed Project report) for
                  Establishment of private university under guidelines of UGC.
                  Hereto establishment of B.Ed. and D.Ed. colleges are the part of
                  successful achievements of SES. ITI and polytechnic institutions
                  are also in our consultancy services list. SES has presence also
                  in accreditation and grading services .
                </p>
              </div>
            )}

            {showHi && (
              <div className="copy-col hindi-col">
                <span className="col-label hi-label">हिंदी</span>
                <p className="hi-para">
                  हालाँकि SES का निगम 2023 से है, लेकिन पेशेवर परामर्श सेवाएं
                  पिछले पांच वर्षों से अधिक समय से विशेष रूप से शिक्षा क्षेत्र में
                  रही हैं। हम पिछले पांच वर्षों से अपने उच्च स्तरीय शैक्षणिक
                  संस्थानों के लिए उनके स्थापना और मान्यता के लिए सलाहकार के रूप
                  में कार्य कर रहे हैं। हमने स्वास्थ्य शिक्षा (नर्सिंग, पैरामेडिकल
                  और फार्मेसी) संस्थानों को मुख्य सलाहकार के रूप में सेवा प्रदान
                  की है, प्रारंभिक विचार से लेकर अंतिम स्थापना और उच्च स्तरीय
                  मान्यता तक। यह परामर्श अवसंरचना विकास से लेकर अंतिम मान्यता और
                  छात्रों की अभिव्यक्ति तक शुरू होता है और प्रवेश के साथ समाप्त
                  होता है। इसी क्रम में, हमने उच्च शिक्षा के प्रबंधन संस्थानों के
                  लिए प्रत्येक स्तर के स्थापना और वैधकरण कार्य में मुख्य सलाहकार
                  और मार्गदर्शक की जिम्मेदारी सफलतापूर्वक निभाई है, जिनमें
                  पाठ्यक्रम BBA, MBA, BCA, MCA और PGDM शामिल हैं।
                </p>
                <p className="hi-para">
                  हमने राज्य सरकार और केंद्रीय सरकार के दोनों स्कूलों की स्थापना
                  और मान्यता की चरणबद्ध प्रक्रिया के प्रत्येक चरण के प्रारंभिक
                  संचालन और प्रबंधन को संभाला है।
                </p>
                <p className="hi-para">
                  SES ने UGC के मार्गदर्शकों के तहत निजी विश्वविद्यालय की स्थापना
                  के लिए विस्तृत परियोजना रिपोर्ट (DPR) तैयार की है। इसके तहत
                  B.Ed. और D.Ed. कॉलेजों की स्थापना SES की सफल उपलब्धियों का
                  हिस्सा है। ITI और पॉलिटेक्निक संस्थान भी हमारी परामर्श सेवाओं की
                  सूची में हैं। SES का उपस्थित दर्जा मान्यता और ग्रेडिंग सेवाओं
                  में भी है।
                </p>
              </div>
            )}
          </div>
        </article>

        {/* Block 3: Founder Feature Card */}
        <article
          data-reveal="founder"
          className={`ses-v2-panel founder-panel ${revealClass("founder")}`}
        >
          <div className="founder-layout">
            <div className="founder-aside">
              <div className="founder-photo-frame">
                <img src={Founder} alt="Founder" />
              </div>
              <h4>
                <FaUserTie /> Mr. Jayant Krishna
              </h4>
              <p className="founder-subtitle">
                <FaUniversity /> Founder
              </p>
            </div>

            <div className={`founder-bio-grid ${langMode !== "both" ? "single-col" : ""}`}>
              {showEn && (
                <div className="copy-col">
                  <span className="col-label">English</span>
                  <p>
                    This enterprise is route by a twenty years well experienced
                    individual Mr. Jayant Krishna senior procurement professional
                    having complete understanding of man-management policy making
                    liaison with corporate, semi-government & government houses
                    commissioning and operational handling. Role as senior personnel
                    & Strong understanding in the role of institute development and
                    implementing strategies.
                  </p>
                </div>
              )}

              {showHi && (
                <div className="copy-col hindi-col">
                  <span className="col-label hi-label">हिंदी</span>
                  <p className="hi-para">
                    यह एंटरप्राइज बीस साल के अनुभवी व्यक्ति श्री जयंत कृष्ण द्वारा
                    चलाया जाता है; जो एक सीनियर प्रोक्योरमेंट प्रोफेशनल हैं और
                    जिन्हें मैन-मैनेजमेंट, पॉलिसी बनाने, कॉर्पोरेट, सेमी-गवर्नमेंट
                    और सरकारी संस्थानों के साथ तालमेल, कमीशनिंग और ऑपरेशनल हैंडलिंग
                    की पूरी समझ है। सीनियर पर्सनल के तौर पर भूमिका और इंस्टीट्यूट
                    डेवलपमेंट और स्ट्रेटेजी लागू करने में मज़बूत समझ।
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Block 4: Why Choose SES */}
        <div className="ses-v2-block">
          <div data-reveal="why-title" className={`block-heading ${revealClass("why-title")}`}>
            <span className="mini-badge">Why Choose Us</span>
            <h3>Why Choose SES</h3>
            <span className="why-underline" />
          </div>

          <div className="strengths-grid">
            {strengths.map((item, idx) => (
              <div
                key={item.title}
                data-reveal={`str-${idx}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`strength-item ${revealClass(`str-${idx}`)}`}
              >
                <span className="strength-sheen" aria-hidden="true" />
                <span className="strength-num">0{idx + 1}</span>
                <div className="strength-icon-ring">
                  <div className="strength-icon">{item.icon}</div>
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Block 5: Mission, Vision & Values (Click-Animated) */}
        <div className="ses-v2-block last-block">
          <div className="pillar-selector-bar" role="tablist" aria-label="Select Mission, Vision, or Values">
            {pillars.map((p) => {
              const isSelected = activePillar === p.title;
              return (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillar(p.title)}
                  style={{ "--pillar-color": p.accent, "--pillar-glow": p.glow }}
                  className={`pillar-tab-btn ${isSelected ? "is-active" : ""}`}
                >
                  <span className="pillar-tab-icon">{p.icon}</span>
                  <span>{p.title}</span>
                </button>
              );
            })}
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar, idx) => {
              const isClickedActive = activePillar === pillar.title;
              return (
                <div
                  key={pillar.title}
                  data-reveal={`pil-${idx}`}
                  onClick={() => setActivePillar(pillar.title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActivePillar(pillar.title);
                    }
                  }}
                  style={{
                    transitionDelay: `${idx * 100}ms`,
                    "--pillar-color": pillar.accent,
                    "--pillar-glow": pillar.glow,
                  }}
                  className={`pillar-card ${revealClass(`pil-${idx}`)} ${
                    isClickedActive ? "is-clicked" : ""
                  }`}
                >
                  <span className="pillar-top-sweep" />
                  <div className="pillar-header">
                    <span className="pillar-icon">{pillar.icon}</span>
                    <h4>{pillar.title}</h4>
                  </div>
                  <p>{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .ses-v2-section {
          background: linear-gradient(180deg, #fff8f2 0%, #fdf3ea 100%);
          padding: 84px 20px;
          font-family: 'Poppins', sans-serif;
          color: #2b2b2b;
        }

        .ses-v2-inner {
          max-width: 1180px;
          margin: 0 auto;
        }

        /* Header */
        .ses-v2-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          margin-bottom: 44px;
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.18);
        }

        .ses-v2-eyebrow {
          margin: 0 0 6px;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #D32F2F;
        }

        .ses-v2-heading {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 700;
          color: #1f1f1f;
        }

        .ses-v2-heading span {
          color: #FF6600;
        }

        /* Language Switcher */
        .lang-toggle {
          display: inline-flex;
          background: #fff;
          padding: 5px;
          border-radius: 999px;
          border: 1px solid rgba(255, 102, 0, 0.28);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
          gap: 4px;
        }

        .lang-toggle button {
          border: none;
          background: transparent;
          padding: 8px 16px;
          border-radius: 999px;
          font-family: inherit;
          font-size: 0.88rem;
          font-weight: 600;
          color: #555;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .lang-toggle button.active {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          box-shadow: 0 4px 12px rgba(211, 47, 47, 0.25);
        }

        /* Cards / Panels */
        .ses-v2-panel {
          background: #fff;
          border-radius: 22px;
          padding: 42px;
          margin-bottom: 36px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(255, 102, 0, 0.14);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .ses-v2-panel:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 40px rgba(255, 102, 0, 0.11);
        }

        .overview-panel {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 40px;
          align-items: start;
        }

        .overview-brand-side {
          text-align: center;
          padding: 24px;
          border-radius: 18px;
          background: #fff9f4;
          border: 1px dashed rgba(255, 102, 0, 0.4);
        }

        .overview-logo-box img {
          width: 230px;
          height: 125px;
          max-width: 100%;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 14px;
          transition: transform 0.35s ease;
        }

        .overview-panel:hover .overview-logo-box img {
          transform: scale(1.04);
        }

        .overview-brand-side h3 {
          margin: 0 0 10px;
          font-size: 1.9rem;
          font-weight: 700;
          color: #FF6600;
        }

        .ses-tag {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 600;
          color: #D32F2F;
          background: rgba(211, 47, 47, 0.09);
          padding: 5px 12px;
          border-radius: 999px;
        }

        /* Copy Grids */
        .overview-copy-grid,
        .scope-grid,
        .founder-bio-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 36px;
        }

        .single-col {
          grid-template-columns: 1fr;
        }

        .col-label {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #FF6600;
          background: rgba(255, 102, 0, 0.1);
          padding: 3px 10px;
          border-radius: 6px;
          margin-bottom: 14px;
        }

        .col-label.hi-label {
          color: #D32F2F;
          background: rgba(211, 47, 47, 0.1);
          text-transform: none;
        }

        .hindi-col {
          border-left: 3px solid #FF6600;
          padding-left: 25px;
        }

        .single-col .hindi-col {
          border-left: none;
          padding-left: 0;
        }

        .copy-col p {
          margin: 0 0 16px;
          font-size: 1.05rem;
          line-height: 1.9;
          color: #555;
          text-align: justify;
        }

        .copy-col p:last-child {
          margin-bottom: 0;
        }

        .copy-col p.hi-para {
          font-size: 1.12rem;
          line-height: 2.0;
        }

        /* Scope Top Bar */
        .panel-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 26px;
          padding-bottom: 16px;
          border-bottom: 1px solid #f0e4da;
        }

        .panel-pill {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 6px 16px;
          border-radius: 999px;
        }

        .panel-meta {
          font-size: 0.88rem;
          font-weight: 600;
          color: #777;
        }

        /* Founder Panel */
        .founder-layout {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 38px;
          align-items: start;
        }

        .founder-aside {
          text-align: center;
          padding: 22px;
          border-radius: 18px;
          background: #fff9f4;
          border: 1px solid rgba(211, 47, 47, 0.18);
        }

        .founder-photo-frame {
          width: 190px;
          height: 215px;
          margin: 0 auto 16px;
          border-radius: 10px;
          padding: 4px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .founder-panel:hover .founder-photo-frame {
          transform: scale(1.06);
          box-shadow: 0 18px 35px rgba(211, 47, 47, 0.35);
        }

        .founder-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 8px;
          display: block;
        }

        .founder-aside h4 {
          margin: 0 0 10px;
          font-size: 1.4rem;
          font-weight: 700;
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .founder-subtitle {
          margin: 0;
          font-size: 0.95rem;
          color: #777;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        /* Section Blocks */
        .ses-v2-block {
          margin-top: 60px;
        }

        .block-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .mini-badge {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #FF6600;
          background: rgba(255, 102, 0, 0.12);
          padding: 5px 14px;
          border-radius: 999px;
          margin-bottom: 10px;
        }

        .block-heading h3 {
          margin: 0 auto 12px;
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          font-weight: 700;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          letter-spacing: 1.2px;
        }

        .why-underline {
          display: block;
          width: 110px;
          height: 4px;
          margin: 0 auto;
          border-radius: 999px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          animation: underlineBreath 2.6s ease-in-out infinite;
        }

        @keyframes underlineBreath {
          0%, 100% { width: 95px; opacity: 0.85; }
          50% { width: 150px; opacity: 1; }
        }

        /* Why Choose SES Grid */
        .strengths-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .strength-item {
          position: relative;
          background: #fff;
          border-radius: 18px;
          padding: 30px 24px;
          border: 2px solid rgba(255, 102, 0, 0.35);
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.04);
          overflow: hidden;
          transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.3s ease,
                      box-shadow 0.34s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .strength-item:hover {
          transform: translateY(-8px) scale(1.01);
          border-color: #FF6600;
          box-shadow: 0 18px 36px rgba(255, 102, 0, 0.16);
        }

        .strength-sheen {
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 102, 0, 0.09),
            transparent
          );
          transform: skewX(-20deg);
          transition: left 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }

        .strength-item:hover .strength-sheen {
          left: 140%;
        }

        .strength-num {
          position: absolute;
          top: 16px;
          right: 18px;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          color: rgba(255, 102, 0, 0.35);
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .strength-item:hover .strength-num {
          color: #D32F2F;
          transform: translateY(-2px);
        }

        .strength-icon-ring {
          width: 62px;
          height: 62px;
          border-radius: 50%;
          padding: 2px;
          background: conic-gradient(from 0deg, #FF6600, #D32F2F, rgba(255, 102, 0, 0.18));
          margin-bottom: 18px;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .strength-item:hover .strength-icon-ring {
          transform: rotate(180deg);
        }

        .strength-icon {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #fff;
          border: 2px solid #D32F2F;
          color: #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.45rem;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.3s ease,
                      color 0.3s ease;
        }

        .strength-item:hover .strength-icon {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          transform: rotate(-180deg);
        }

        .strength-item h4 {
          margin: 0 0 10px;
          font-size: 1.45rem;
          font-weight: 700;
          color: #D32F2F;
        }

        .strength-item p {
          margin: 0;
          font-size: 1.05rem;
          line-height: 1.8;
          color: #555;
        }

        /* Pillar Selector Tabs + Click Animations */
        .pillar-selector-bar {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .pillar-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 22px;
          border-radius: 999px;
          border: 2px solid rgba(0, 0, 0, 0.08);
          background: #fff;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.92rem;
          font-weight: 700;
          color: #444;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.28s ease,
                      color 0.28s ease,
                      border-color 0.28s ease,
                      box-shadow 0.28s ease;
        }

        .pillar-tab-btn:hover {
          transform: translateY(-2px);
          border-color: var(--pillar-color);
          color: var(--pillar-color);
        }

        .pillar-tab-btn.is-active {
          background: var(--pillar-color);
          border-color: var(--pillar-color);
          color: #fff;
          transform: translateY(-3px) scale(1.04);
          box-shadow: 0 10px 22px var(--pillar-glow);
        }

        .pillar-tab-icon {
          display: flex;
          font-size: 1rem;
        }

        /* Mission Vision Values Cards */
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .pillar-card {
          position: relative;
          background: #fff;
          border-radius: 20px;
          padding: 32px 28px;
          border-top: 5px solid var(--pillar-color, #FF6600);
          border-right: 2px solid transparent;
          border-bottom: 2px solid transparent;
          border-left: 2px solid transparent;
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.06);
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.32s ease;
        }

        .pillar-top-sweep {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: var(--pillar-color, #FF6600);
          transform: scaleX(0.35);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pillar-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.1);
        }

        .pillar-card:hover .pillar-top-sweep {
          transform: scaleX(1);
        }

        .pillar-card.is-clicked {
          transform: translateY(-10px) scale(1.02);
          border-color: var(--pillar-color, #FF6600);
          box-shadow: 0 22px 46px var(--pillar-glow, rgba(255, 102, 0, 0.25));
          animation: pillarPopIn 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pillar-card.is-clicked .pillar-top-sweep {
          transform: scaleX(1);
          height: 6px;
        }

        @keyframes pillarPopIn {
          0% { transform: translateY(0) scale(0.97); }
          55% { transform: translateY(-13px) scale(1.03); }
          100% { transform: translateY(-10px) scale(1.02); }
        }

        .pillar-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 16px;
        }

        .pillar-icon {
          position: relative;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--pillar-color, #FF6600);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.38s ease;
        }

        .pillar-icon::after {
          content: "";
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          border: 2px dashed var(--pillar-color, #FF6600);
          opacity: 0;
          transform: scale(0.82);
          transition: opacity 0.35s ease, transform 0.45s ease;
        }

        .pillar-card:hover .pillar-icon,
        .pillar-card.is-clicked .pillar-icon {
          transform: scale(1.12) rotate(-10deg);
          box-shadow: 0 8px 20px var(--pillar-glow);
        }

        .pillar-card.is-clicked .pillar-icon::after {
          opacity: 0.85;
          transform: scale(1.08) rotate(110deg);
        }

        .pillar-header h4 {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: var(--pillar-color, #FF6600);
        }

        .pillar-card p {
          margin: 0;
          font-size: 1.05rem;
          line-height: 1.8;
          color: #555;
          text-align: justify;
          transition: color 0.3s ease;
        }

        .pillar-card.is-clicked p {
          color: #2f2f2f;
        }

        /* Scroll Reveal */
        .about-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .about-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 960px) {
          .overview-panel,
          .founder-layout {
            grid-template-columns: 1fr;
          }
          .strengths-grid,
          .pillars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 720px) {
          .ses-v2-section {
            padding: 60px 16px;
          }
          .ses-v2-panel {
            padding: 26px 20px;
          }
          .overview-copy-grid,
          .scope-grid,
          .founder-bio-grid,
          .strengths-grid,
          .pillars-grid {
            grid-template-columns: 1fr;
          }
          .hindi-col {
            border-left: none;
            padding-left: 0;
            border-top: 2px dashed rgba(255, 102, 0, 0.3);
            padding-top: 22px;
          }
        }
      `}</style>
    </section>
  );
}

export default About;