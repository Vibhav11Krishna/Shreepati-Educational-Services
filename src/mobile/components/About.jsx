import React, { useEffect, useRef, useState } from "react";
import Logo from "../../assets/logo.jpg";
import Founder from "../../assets/founder.jpg";
import {
  FaUserTie,
  FaUniversity,
  FaBullseye,
  FaEye,
  FaHandshake,
  FaSchool,
  FaBookOpen,
  FaLaptopCode,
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
  const [scrollProgress, setScrollProgress] = useState(0);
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
      { threshold: 0.08 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-reveal]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(100);
        return;
      }
      const current = Math.min(Math.max(-rect.top, 0), total);
      setScrollProgress((current / total) * 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const revealClass = (id) =>
    `ses-sync-reveal ${visibleIds[id] ? "is-shown" : ""}`;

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
      color: "#FF6600",
      glow: "rgba(255, 102, 0, 0.25)",
      text: "To empower students with practical knowledge and values for life.",
    },
    {
      title: "Vision",
      icon: <FaEye />,
      color: "#D32F2F",
      glow: "rgba(211, 47, 47, 0.25)",
      text: "To be a leading educational institute known for excellence and innovation.",
    },
    {
      title: "Values",
      icon: <FaHandshake />,
      color: "#43A047",
      glow: "rgba(67, 160, 71, 0.25)",
      text: "Integrity, empathy, perseverance, and creativity guide every learner.",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="ses-sync-section">
      {/* Scroll Progress Bar */}
      <div className="ses-sync-progress" aria-hidden="true">
        <div
          className="ses-sync-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle Background Icons */}
      <div className="ses-sync-bg-icons" aria-hidden="true">
        <FaSchool size={40} color="#FF6600" className="ses-sync-float-a" />
        <FaBookOpen size={40} color="#E53935" className="ses-sync-float-b" />
        <FaLaptopCode size={40} color="#0288D1" className="ses-sync-float-a" />
      </div>

      <div className="ses-sync-container">
        {/* Heading + Language Switcher */}
        <header
          data-reveal="header"
          className={`ses-sync-header ${revealClass("header")}`}
        >
          <div className="ses-sync-header-copy">
            <span className="ses-sync-kicker">Shreepati Educational Services</span>
            <h2 className="ses-sync-title">
              About <span className="ses-sync-title-accent">Us</span>
              <span className="ses-sync-title-underline" />
            </h2>
          </div>

          <div className="ses-sync-lang-switch" role="group" aria-label="Language view">
            <button
              type="button"
              className={langMode === "both" ? "is-active" : ""}
              onClick={() => setLangMode("both")}
            >
              Both
            </button>
            <button
              type="button"
              className={langMode === "en" ? "is-active" : ""}
              onClick={() => setLangMode("en")}
            >
              English
            </button>
            <button
              type="button"
              className={langMode === "hi" ? "is-active" : ""}
              onClick={() => setLangMode("hi")}
            >
              हिंदी
            </button>
          </div>
        </header>

        {/* About Shreepati Section */}
        <article
          data-reveal="about-box"
          className={`ses-sync-card about-top ${revealClass("about-box")}`}
        >
          <div className="ses-sync-brand-top">
            <img
              src={Logo}
              alt="Shreepati Logo"
              className="ses-sync-logo"
            />
            <h3 className="ses-sync-brand-name">Shreepati Educational Services</h3>
            <span className="ses-sync-badge">Academic & Institutional Advisory</span>
          </div>

          <div
            className={`ses-sync-bilingual ${
              langMode !== "both" ? "is-single" : ""
            }`}
          >
            {showEn && (
              <div className="ses-sync-col">
                <span className="ses-sync-lang-pill en">English</span>
                <p className="ses-sync-para">
                  Shreepati Educational Services (SES) delivers a platform to source
                  academics where education flows like a river. Educational
                  institutions play a vital role in promoting education, making it
                  more accessible, and fostering social awareness and change.
                </p>

                <p className="ses-sync-para">
                  This enterprise is led by a twenty-year experienced individual,
                  Mr. Jayant Krishna  a senior procurement professional with a
                  complete understanding of man-management, policy-making, liaison
                  with corporate, semi-government, and government organizations,
                  commissioning, and operational handling. He has strong expertise in
                  institutional development and implementing strategic growth
                  initiatives.
                </p>
              </div>
            )}

            {showEn && showHi && <div className="ses-sync-divider" />}

            {showHi && (
              <div className="ses-sync-col is-hi">
                <span className="ses-sync-lang-pill hi">हिंदी</span>
                <p className="ses-sync-para">
                  श्रीपति एजुकेशनल सर्विसेज़ (SES) शिक्षा के क्षेत्र में काम करने वाले
                  लोगों को एक ऐसा प्लेटफॉर्म देता है, जहाँ शिक्षा एक नदी की तरह बहती है।
                  एजुकेशनल इंस्टीट्यूशंस शिक्षा को बढ़ावा देने में अहम भूमिका निभाते हैं,
                  जिसमें इसे ज़्यादा सुलभ बनाना, सामाजिक जागरूकता और बदलाव लाना शामिल है।
                </p>

                <p className="ses-sync-para">
                  इस एंटरप्राइज का नेतृत्व बीस वर्षों के अनुभवी व्यक्ति श्री जयंत कृष्ण
                  द्वारा किया जा रहा है। वे एक सीनियर प्रोक्योरमेंट प्रोफेशनल हैं, जिन्हें
                  मैन-मैनेजमेंट, पॉलिसी निर्माण, कॉर्पोरेट, सेमी-गवर्नमेंट और सरकारी
                  संस्थानों के साथ तालमेल, कमीशनिंग, और ऑपरेशनल हैंडलिंग की पूरी समझ है।
                  संस्थान विकास और रणनीति के कार्यान्वयन में उनकी गहरी विशेषज्ञता है।
                </p>
              </div>
            )}
          </div>
        </article>

        {/* Consultancy Section */}
        <article
          data-reveal="consultancy-box"
          className={`ses-sync-card consultancy-top ${revealClass("consultancy-box")}`}
        >
          <div className="ses-sync-card-bar">
            <span className="ses-sync-pill-grad">Consultancy & Accreditation</span>
            <span className="ses-sync-meta">Est. 2023 • 5+ Years Domain Advisory</span>
          </div>

          <div
            className={`ses-sync-bilingual ${
              langMode !== "both" ? "is-single" : ""
            }`}
          >
            {showEn && (
              <div className="ses-sync-col">
                <span className="ses-sync-lang-pill en">English</span>
                <p className="ses-sync-para">
                  However the corporation of SES is with 2023 but the professional
                  consultancy services have been for more than last five years
                  particularly in education domain. We have been acting as
                  consultant to our high level educational institution for their
                  establishment and accreditation for the last five years. We have
                  provided our services as chief consultant to health education
                  (Nursing, Paramedical & Pharmacy) institutions from grassroots
                  idea to final establishment with apex level accreditation. This
                  consultancy starts from infrastructures development to final
                  accreditation and reaching up to mobilization of students and
                  ends with admission. In the same sequence we have successfully
                  performed the responsibility of chief advisor and guide for the
                  establishment and validation work of each level for the
                  management institutions of higher education for the courses BBA,
                  MBA, BCA, and MCA & PGDM.
                </p>

                <p className="ses-sync-para">
                  We have handled the initial operations and management of each
                  stage of phased process of establishment and recognition of both
                  of state government as well as central government schools.
                </p>

                <p className="ses-sync-para">
                  SES has accomplished DPR (Detailed Project report) for
                  Establishment of private university under guidelines of UGC.
                  Hereto establishment of B.Ed. and D.Ed. colleges are the part of
                  successful achievements of SES. ITI and polytechnic institutions
                  are also in our consultancy services list. SES has presence also
                  in accreditation and grading services .
                </p>
              </div>
            )}

            {showEn && showHi && <div className="ses-sync-divider" />}

            {showHi && (
              <div className="ses-sync-col is-hi">
                <span className="ses-sync-lang-pill hi">हिंदी</span>
                <p className="ses-sync-para">
                  हालाँकि SES का निगम 2023 में है, लेकिन पेशेवर परामर्श सेवाएं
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

                <p className="ses-sync-para">
                  हमने राज्य सरकार और केंद्रीय सरकार के दोनों स्कूलों की स्थापना
                  और मान्यता की चरणबद्ध प्रक्रिया के प्रत्येक चरण के प्रारंभिक
                  संचालन और प्रबंधन को संभाला है।
                </p>

                <p className="ses-sync-para">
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

        {/* Founder Section */}
        <article
          data-reveal="founder-box"
          className={`ses-sync-card founder-bottom ${revealClass("founder-box")}`}
        >
          <div className="ses-sync-founder-head">
            <div className="ses-sync-founder-wrap">
              <div className="ses-sync-founder-ring">
                <img
                  src={Founder}
                  alt="Founder"
                  className="ses-sync-founder-img"
                />
              </div>
            </div>

            <h4 className="ses-sync-founder-name">
              <FaUserTie className="ses-sync-ico" />
              Mr. Jayant Krishna
            </h4>
            <p className="ses-sync-founder-role">
              <FaUniversity className="ses-sync-ico" />
              Founder
            </p>
          </div>

          <div
            className={`ses-sync-bilingual ${
              langMode !== "both" ? "is-single" : ""
            }`}
          >
            {showEn && (
              <div className="ses-sync-col">
                <span className="ses-sync-lang-pill en">English</span>
                <p className="ses-sync-para founder-en-para">
                  This enterprise is routed by a twenty-year well-experienced individual,
                  Mr. Jayant Krishna a senior procurement professional having complete
                  understanding of man-management, policy-making, liaison with corporate,
                  semi-government, and government organizations, commissioning, and operational
                  handling. He plays a senior role with a strong understanding of institutional
                  development and implementing growth strategies.
                </p>
              </div>
            )}

            {showEn && showHi && <div className="ses-sync-divider" />}

            {showHi && (
              <div className="ses-sync-col is-hi">
                <span className="ses-sync-lang-pill hi">हिंदी</span>
                <p className="ses-sync-para">
                  इस एंटरप्राइज का नेतृत्व बीस वर्षों के अनुभवी व्यक्ति श्री जयंत कृष्ण
                  द्वारा किया जा रहा है। वे एक सीनियर प्रोक्योरमेंट प्रोफेशनल हैं जिन्हें
                  मैन-मैनेजमेंट, पॉलिसी निर्माण, कॉर्पोरेट, सेमी-गवर्नमेंट और सरकारी
                  संस्थानों के साथ तालमेल, कमीशनिंग और ऑपरेशनल हैंडलिंग की पूरी समझ है।
                  उन्होंने संस्थान विकास और रणनीतिक योजनाओं के क्रियान्वयन में महत्वपूर्ण
                  भूमिका निभाई है।
                </p>
              </div>
            )}
          </div>
        </article>

        {/* SECTION 5: Why Choose SES */}
        <div className="ses-sync-why-block">
          <div
            data-reveal="why-head"
            className={`ses-sync-why-head ${revealClass("why-head")}`}
          >
            <span className="ses-sync-why-tag">Why Choose Us</span>
            <h4 className="ses-sync-why-title">
              Why Choose SES
              <span className="ses-sync-why-bar" />
            </h4>
          </div>

          <div className="why-choose-grid">
            {strengths.map((item, i) => (
              <div
                key={item.title}
                data-reveal={`why-${i}`}
                style={{ transitionDelay: `${i * 80}ms` }}
                className={`why-choose-card ${revealClass(`why-${i}`)}`}
              >
                <span className="why-sheen" aria-hidden="true" />
                <span className="why-num">0{i + 1}</span>

                <div className="why-icon-orbit">
                  <div className="why-icon">{item.icon}</div>
                </div>

                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission / Vision / Values (Click-Animated) */}
        <div className="ses-sync-mvv-block">
          <div
            className="ses-sync-mvv-tabs"
            role="tablist"
            aria-label="Mission, Vision, Values"
          >
            {pillars.map((p) => {
              const selected = activePillar === p.title;
              return (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActivePillar(p.title)}
                  style={{ "--p-color": p.color, "--p-glow": p.glow }}
                  className={`ses-sync-mvv-tab ${selected ? "is-active" : ""}`}
                >
                  <span className="ses-sync-tab-icon">{p.icon}</span>
                  <span>{p.title}</span>
                </button>
              );
            })}
          </div>

          <div className="ses-sync-mvv-list">
            {pillars.map((item, i) => {
              const isClicked = activePillar === item.title;
              return (
                <div
                  key={item.title}
                  data-reveal={`mvv-${i}`}
                  onClick={() => setActivePillar(item.title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActivePillar(item.title);
                    }
                  }}
                  style={{
                    transitionDelay: `${i * 100}ms`,
                    borderColor: item.color,
                    "--p-color": item.color,
                    "--p-glow": item.glow,
                  }}
                  className={`ses-sync-mvv-card ${revealClass(`mvv-${i}`)} ${
                    isClicked ? "is-clicked" : ""
                  }`}
                >
                  <span className="ses-sync-mvv-ribbon" />
                  <div
                    className="ses-sync-mvv-icon"
                    style={{ background: item.color }}
                  >
                    {item.icon}
                  </div>
                  <h4 style={{ color: item.color }}>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .ses-sync-section {
          background:
            radial-gradient(circle at 12% 14%, rgba(255, 102, 0, 0.1), transparent 36%),
            radial-gradient(circle at 88% 36%, rgba(211, 47, 47, 0.08), transparent 40%),
            linear-gradient(180deg, #fff9f4 0%, #fdf6f0 55%, #faeee4 100%);
          padding: 50px 15px 72px;
          font-family: 'Poppins', sans-serif;
          color: #333;
          position: relative;
          overflow-x: clip;
        }

        /* Top Scroll Progress */
        .ses-sync-progress {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: rgba(255, 102, 0, 0.12);
          z-index: 20;
          margin-bottom: 16px;
          border-radius: 999px;
          overflow: hidden;
        }

        .ses-sync-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          transition: width 0.12s linear;
        }

        /* Subtle Background Icons */
        .ses-sync-bg-icons {
          position: absolute;
          left: 10px;
          top: 28%;
          display: flex;
          flex-direction: column;
          gap: 60px;
          opacity: 0.055;
          pointer-events: none;
          z-index: 1;
        }

        .ses-sync-float-a {
          animation: syncFloatA 6s ease-in-out infinite;
        }

        .ses-sync-float-b {
          animation: syncFloatB 5s ease-in-out infinite;
        }

        @keyframes syncFloatA {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes syncFloatB {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }

        .ses-sync-container {
          max-width: 1140px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Header */
        .ses-sync-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          margin-bottom: 42px;
          text-align: center;
        }

        .ses-sync-kicker {
          display: block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-sync-title {
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.9rem, 4vw, 2.75rem);
          color: #FF6600;
          text-transform: uppercase;
          margin: 0;
          position: relative;
          padding-bottom: 12px;
          letter-spacing: 1px;
        }

        .ses-sync-title-accent {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-sync-title-underline {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 110px;
          height: 4px;
          border-radius: 4px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
        }

        /* Language Switcher */
        .ses-sync-lang-switch {
          display: inline-flex;
          background: #fff;
          padding: 4px;
          border-radius: 999px;
          border: 1px solid rgba(255, 102, 0, 0.28);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
          gap: 4px;
        }

        .ses-sync-lang-switch button {
          border: none;
          background: transparent;
          padding: 7px 16px;
          border-radius: 999px;
          font-family: inherit;
          font-size: 0.85rem;
          font-weight: 600;
          color: #555;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .ses-sync-lang-switch button.is-active {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          box-shadow: 0 4px 12px rgba(211, 47, 47, 0.25);
        }

        /* Cards */
        .ses-sync-card {
          background: #fff;
          border-radius: 20px;
          padding: 28px 24px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
          margin-bottom: 40px;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease;
        }

        .ses-sync-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(255, 102, 0, 0.12);
        }

        .about-top {
          border-top: 4px solid #FF6600;
        }

        .consultancy-top {
          border-top: 4px solid #D32F2F;
        }

        .founder-bottom {
          text-align: center;
          border-bottom: 4px solid #D32F2F;
        }

        /* Logo — strictly clean, no outer border/frame */
        .ses-sync-brand-top {
          text-align: center;
          margin-bottom: 22px;
        }

        .ses-sync-logo {
          width: 160px;
          height: 90px;
          object-fit: cover;
          margin: 0 auto 10px;
          display: block;
          border: none;
          outline: none;
          box-shadow: none;
          background: transparent;
          transition: transform 0.35s ease;
        }

        .ses-sync-card:hover .ses-sync-logo {
          transform: scale(1.04);
        }

        .ses-sync-brand-name {
          font-size: clamp(1.3rem, 2.5vw, 1.8rem);
          color: #FF6600;
          font-weight: 700;
          margin: 0 0 8px;
        }

        .ses-sync-badge {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 600;
          color: #D32F2F;
          background: rgba(211, 47, 47, 0.1);
          padding: 4px 12px;
          border-radius: 999px;
        }

        .ses-sync-card-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
          padding-bottom: 14px;
          border-bottom: 1px solid #f0e4da;
        }

        .ses-sync-pill-grad {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 5px 14px;
          border-radius: 999px;
        }

        .ses-sync-meta {
          font-size: 0.82rem;
          font-weight: 600;
          color: #777;
        }

        /* Bilingual Layout */
        .ses-sync-bilingual {
          display: flex;
          flex-direction: column;
          animation: syncFade 0.32s ease;
        }

        @keyframes syncFade {
          from { opacity: 0.35; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ses-sync-lang-pill {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 6px;
          margin-bottom: 12px;
        }

        .ses-sync-lang-pill.en {
          color: #FF6600;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-sync-lang-pill.hi {
          color: #D32F2F;
          background: rgba(211, 47, 47, 0.11);
          text-transform: none;
        }

        .ses-sync-para {
          font-size: 1rem;
          color: #555;
          line-height: 1.8;
          text-align: justify;
          margin: 0 0 15px;
        }

        .ses-sync-para:last-child {
          margin-bottom: 0;
        }

        .founder-en-para {
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .ses-sync-divider {
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          border-radius: 2px;
          margin: 20px 0;
        }

        /* Founder */
        .ses-sync-founder-head {
          text-align: center;
          margin-bottom: 18px;
        }

        .ses-sync-founder-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin-bottom: 15px;
        }

        .ses-sync-founder-ring {
          padding: 4px;
          border-radius: 12px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease;
        }

        .founder-bottom:hover .ses-sync-founder-ring {
          transform: scale(1.06);
          box-shadow: 0 16px 32px rgba(211, 47, 47, 0.32);
        }

        .ses-sync-founder-img {
          width: 180px;
          height: 210px;
          border-radius: 9px;
          object-fit: cover;
          display: block;
          background: #fff;
        }

        .ses-sync-founder-name {
          color: #D32F2F;
          font-weight: 700;
          font-size: 1.25rem;
          margin: 0 0 8px;
        }

        .ses-sync-founder-role {
          color: #777;
          font-size: 0.92rem;
          margin: 0 0 16px;
        }

        .ses-sync-ico {
          margin-right: 6px;
          vertical-align: -1px;
        }

        /* Why Choose SES */
        .ses-sync-why-block {
          margin-bottom: 64px;
        }

        .ses-sync-why-head {
          text-align: center;
          margin-bottom: 42px;
        }

        .ses-sync-why-tag {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #FF6600;
          background: rgba(255, 102, 0, 0.12);
          padding: 4px 13px;
          border-radius: 999px;
          margin-bottom: 8px;
        }

        .ses-sync-why-title {
          text-align: center;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          position: relative;
          display: inline-block;
          padding-bottom: 14px;
        }

        .ses-sync-why-bar {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 170px;
          height: 5px;
          border-radius: 6px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          animation: syncBarPulse 2.6s ease-in-out infinite;
        }

        @keyframes syncBarPulse {
          0%, 100% { width: 140px; opacity: 0.85; }
          50% { width: 190px; opacity: 1; }
        }

        .why-choose-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .why-choose-card {
          position: relative;
          background: #fff;
          border-radius: 20px;
          padding: 36px 26px;
          border: 3px solid #FF6600;
          text-align: center;
          overflow: hidden;
          transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.3s ease,
                      box-shadow 0.34s ease;
        }

        .why-choose-card:hover {
          transform: translateY(-7px);
          border-color: #D32F2F;
          box-shadow: 0 16px 32px rgba(255, 102, 0, 0.14);
        }

        .why-sheen {
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 102, 0, 0.1),
            transparent
          );
          transform: skewX(-20deg);
          transition: left 0.6s ease;
          pointer-events: none;
        }

        .why-choose-card:hover .why-sheen {
          left: 140%;
        }

        .why-num {
          position: absolute;
          top: 14px;
          right: 16px;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          color: rgba(255, 102, 0, 0.45);
        }

        .why-icon-orbit {
          width: 76px;
          height: 76px;
          margin: 0 auto 20px;
          border-radius: 50%;
          padding: 3px;
          background: conic-gradient(from 0deg, #FF6600, #D32F2F, rgba(255, 102, 0, 0.2));
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .why-choose-card:hover .why-icon-orbit {
          transform: rotate(180deg);
        }

        .why-icon {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #fff;
          border: 3px solid #D32F2F;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #D32F2F;
          font-size: 1.75rem;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.3s ease,
                      color 0.3s ease;
        }

        .why-choose-card:hover .why-icon {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          transform: rotate(-180deg);
        }

        .why-choose-card h4 {
          font-size: 1.4rem;
          font-weight: 700;
          color: #D32F2F;
          margin: 0 0 12px;
        }

        .why-choose-card p {
          font-size: 1.05rem;
          color: #555;
          line-height: 1.8;
          margin: 0;
        }

        /* Mission / Vision / Values (Click-Animated) */
        .ses-sync-mvv-block {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .ses-sync-mvv-tabs {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .ses-sync-mvv-tab {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 999px;
          border: 2px solid rgba(0, 0, 0, 0.08);
          background: #fff;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          color: #444;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;
        }

        .ses-sync-mvv-tab.is-active {
          background: var(--p-color);
          border-color: var(--p-color);
          color: #fff;
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 8px 18px var(--p-glow);
        }

        .ses-sync-tab-icon {
          display: flex;
        }

        .ses-sync-mvv-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .ses-sync-mvv-card {
          position: relative;
          background: #fff;
          border-radius: 18px;
          padding: 26px 22px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border: 2px solid;
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease;
        }

        .ses-sync-mvv-ribbon {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--p-color);
          transform: scaleX(0.3);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .ses-sync-mvv-card:hover .ses-sync-mvv-ribbon,
        .ses-sync-mvv-card.is-clicked .ses-sync-mvv-ribbon {
          transform: scaleX(1);
        }

        .ses-sync-mvv-card.is-clicked {
          transform: translateY(-5px) scale(1.015);
          box-shadow: 0 15px 32px var(--p-glow);
          animation: syncMvvPop 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes syncMvvPop {
          0% { transform: translateY(0) scale(0.98); }
          55% { transform: translateY(-8px) scale(1.025); }
          100% { transform: translateY(-5px) scale(1.015); }
        }

        .ses-sync-mvv-icon {
          position: relative;
          width: 60px;
          height: 60px;
          margin: 0 auto 15px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 1.5rem;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-sync-mvv-icon::after {
          content: "";
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          border: 2px dashed var(--p-color);
          opacity: 0;
          transform: scale(0.82);
          transition: opacity 0.3s ease, transform 0.4s ease;
        }

        .ses-sync-mvv-card:hover .ses-sync-mvv-icon,
        .ses-sync-mvv-card.is-clicked .ses-sync-mvv-icon {
          transform: scale(1.1) rotate(-8deg);
        }

        .ses-sync-mvv-card.is-clicked .ses-sync-mvv-icon::after {
          opacity: 0.85;
          transform: scale(1.06) rotate(95deg);
        }

        .ses-sync-mvv-card h4 {
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          margin: 0 0 10px;
          font-size: 1.3rem;
        }

        .ses-sync-mvv-card p {
          font-size: 1rem;
          color: #555;
          line-height: 1.7;
          margin: 0;
        }

        /* Scroll Reveal */
        .ses-sync-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-sync-reveal.is-shown {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive Grid */
        @media (max-width: 992px) {
          .why-choose-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .ses-sync-section {
            padding: 40px 12px 56px;
          }

          .ses-sync-card {
            padding: 20px 16px;
            border-radius: 16px;
          }

          .why-choose-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .why-choose-card {
            padding: 32px 20px;
          }

          .why-choose-grid h4 {
            font-size: 1.3rem;
          }

          .why-choose-grid p {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
}

export default About;