import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../mobile/components/Navbar";
import Footer from "../mobile/components/Footer";

const LOGO_URL =
  "https://res.cloudinary.com/dqmkivr5i/image/upload/v1788717869/logoshreepati_fcfony.png";

const SECTIONS = [
  {
    heading: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using the Shreepati Educational Services (SES) website, reading our Knowledge Hub guides, watching educational videos, or reaching out to our team, you agree to these Terms of Service and all applicable laws.",
    ],
  },
  {
    heading: "2. Advisory & Informational Scope",
    paragraphs: [
      "Articles, checklists, videos, and general summaries published across our website are provided for educational and informational guidance.",
      "Project timelines, regulatory approvals, university or board affiliations, admissions, visa outcomes, and financing approvals depend on independent authorities, institutions, eligibility rules, and documentation accuracy. Specific consultancy engagements follow mutually agreed scope and terms.",
    ],
  },
  {
    heading: "3. Intellectual Property",
    paragraphs: [
      "All logos, branding (including the Shreepati Educational Services emblem), original written guides, layouts, and graphics on this site belong to Shreepati Educational Services or their respective licensors.",
    ],
    bullets: [
      "You may view and share links to pages for personal or institutional reference.",
      "You may not copy, republish, alter, or commercially exploit site materials without prior written permission.",
    ],
  },
  {
    heading: "4. Acceptable Use & External Links",
    paragraphs: [
      "You agree not to submit false or harmful inquiries, attempt unauthorized access, or interfere with normal website operation.",
      "Links to third-party platforms, social channels, or external resources are provided for convenience; Shreepati Educational Services is not responsible for their content or privacy practices.",
    ],
  },
];

function TermsOfService({ openLogin }) {
  const [logoError, setLogoError] = useState(false);
  const [visibleMap, setVisibleMap] = useState({});
  const rootRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

    const targets = rootRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const revCls = (key) => `ses-pol-rev ${visibleMap[key] ? "is-open" : ""}`;

  return (
    <>
      <Navbar openLogin={openLogin} />

      <div ref={rootRef} className="ses-pol-page">
        <div className="ses-pol-glow ses-pol-glow-1" aria-hidden="true" />
        <div className="ses-pol-glow ses-pol-glow-2" aria-hidden="true" />

        <main className="ses-pol-container">
          <header
            data-rev="tos-hero"
            style={{ transitionDelay: "60ms" }}
            className={`ses-pol-hero ${revCls("tos-hero")}`}
          >
            <div className="ses-pol-brand">
              {!logoError ? (
                <img
                  src={LOGO_URL}
                  alt="Shreepati Educational Services Logo"
                  className="ses-pol-logo"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="ses-pol-logo-fb">SES</span>
              )}
              <span className="ses-pol-eyebrow">Engagement &amp; Usage Terms</span>
            </div>

            <h1 className="ses-pol-h1">
              Terms of <span className="ses-pol-grad">Service</span>
            </h1>

            <p className="ses-pol-lead">
              Terms and conditions governing your use of the Shreepati
              Educational Services website, resources, and advisory information.
            </p>

            <div className="ses-pol-badges">
              <span className="ses-pol-badge">
                Updated: <strong>December 8, 2026</strong>
              </span>
              <span className="ses-pol-badge">
                Organization: <strong>Shreepati Educational Services</strong>
              </span>
            </div>
          </header>

          <nav aria-label="Policy pages" className="ses-pol-switcher">
            <Link to="/privacy-policy" className="ses-pol-switch-btn">
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="ses-pol-switch-btn is-active"
            >
              Terms of Service
            </Link>
            <Link to="/cookies-policy" className="ses-pol-switch-btn">
              Cookies Policy
            </Link>
          </nav>

          <div className="ses-pol-stack">
            {SECTIONS.map((sec, idx) => {
              const key = `tos-sec-${idx}`;
              return (
                <section
                  key={sec.heading}
                  data-rev={key}
                  style={{ transitionDelay: `${Math.min(idx * 65, 240)}ms` }}
                  className={`ses-pol-card ${revCls(key)}`}
                >
                  <h2 className="ses-pol-h2">{sec.heading}</h2>
                  {sec.paragraphs?.map((p, i) => (
                    <p key={i} className="ses-pol-p">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="ses-pol-ul">
                      {sec.bullets.map((b, i) => (
                        <li key={i} className="ses-pol-li">
                          <span className="ses-pol-dot" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}

            <section
              data-rev="tos-contact"
              style={{ transitionDelay: "260ms" }}
              className={`ses-pol-card ses-pol-card-accent ${revCls("tos-contact")}`}
            >
              <h2 className="ses-pol-h2">Questions About Terms</h2>
              <p className="ses-pol-p">
                For questions regarding these Terms of Service or consultancy
                scope, reach out to Shreepati Educational Services:
              </p>
              <div className="ses-pol-info-list">
                <div>
                  <strong>Address:</strong> Near JD Womens College, Hari Niwas
                  Apartment, G-01, Nand Gaon, Patna, Bihar - 800014
                </div>
                <div>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:jayantkrishna@yahoo.in">
                    jayantkrishna@yahoo.in
                  </a>
                </div>
                <div>
                  <strong>Phone / WhatsApp:</strong>{" "}
                  <a href="tel:+919801066182">+91 9801066182</a>
                </div>
              </div>
            </section>
          </div>
        </main>

        <Footer />

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;900&family=Poppins:wght@300;400;500;600;700&display=swap');

          .ses-pol-page {
            position: relative;
            min-height: 100vh;
            background: #fdf6f0;
            color: #241d19;
            font-family: 'Poppins', sans-serif;
            padding-top: 94px;
            overflow-x: clip;
          }

          .ses-pol-glow {
            position: fixed;
            border-radius: 50%;
            pointer-events: none;
            filter: blur(82px);
            z-index: 0;
          }

          .ses-pol-glow-1 {
            width: 320px;
            height: 320px;
            top: 110px;
            left: -85px;
            background: rgba(255, 102, 0, 0.12);
          }

          .ses-pol-glow-2 {
            width: 300px;
            height: 300px;
            bottom: 14%;
            right: -85px;
            background: rgba(211, 47, 47, 0.09);
          }

          .ses-pol-container {
            position: relative;
            z-index: 1;
            max-width: 980px;
            margin: 0 auto;
            padding: 24px 22px 76px;
            box-sizing: border-box;
          }

          .ses-pol-hero {
            background: linear-gradient(155deg, #ffffff 0%, #fff4ea 100%);
            border: 1.5px solid rgba(255, 102, 0, 0.24);
            border-radius: 26px;
            padding: 32px 28px;
            box-shadow: 0 12px 30px rgba(65, 26, 5, 0.06);
            margin-bottom: 20px;
          }

          .ses-pol-brand {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
          }

          .ses-pol-logo,
          .ses-pol-logo-fb {
            width: 44px;
            height: 44px;
            border-radius: 13px;
            object-fit: contain;
            background: #ffffff;
            border: 1.5px solid rgba(255, 102, 0, 0.3);
            padding: 4px;
            box-sizing: border-box;
          }

          .ses-pol-logo-fb {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.8rem;
            font-weight: 800;
            color: #D32F2F;
            padding: 0;
          }

          .ses-pol-eyebrow {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 1.4px;
            text-transform: uppercase;
            color: #c63626;
          }

          .ses-pol-h1 {
            margin: 0;
            font-family: 'Orbitron', sans-serif;
            font-size: clamp(1.85rem, 4.5vw, 2.85rem);
            font-weight: 900;
            line-height: 1.2;
            color: #1f1916;
          }

          .ses-pol-grad {
            background: linear-gradient(90deg, #FF6600, #D32F2F);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .ses-pol-lead {
            margin: 12px 0 0;
            max-width: 720px;
            font-size: 0.96rem;
            line-height: 1.68;
            color: #4f443e;
          }

          .ses-pol-badges {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 20px;
          }

          .ses-pol-badge {
            font-size: 0.8rem;
            color: #4b3f39;
            background: rgba(253, 246, 240, 0.95);
            border: 1px solid rgba(255, 102, 0, 0.22);
            padding: 6px 14px;
            border-radius: 999px;
          }

          .ses-pol-badge strong {
            color: #1f1916;
          }

          .ses-pol-switcher {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 24px;
          }

          .ses-pol-switch-btn {
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 999px;
            border: 1.5px solid rgba(255, 102, 0, 0.26);
            background: #ffffff;
            color: #3d332d;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.7px;
            text-transform: uppercase;
            box-shadow: 0 4px 12px rgba(65, 26, 5, 0.04);
            transition:
              background 0.22s ease,
              color 0.22s ease,
              border-color 0.22s ease,
              transform 0.22s ease,
              box-shadow 0.22s ease;
          }

          .ses-pol-switch-btn:hover {
            border-color: #FF6600;
            color: #FF6600;
            transform: translateY(-1px);
          }

          .ses-pol-switch-btn.is-active {
            background: linear-gradient(90deg, #FF6600, #D32F2F);
            border-color: transparent;
            color: #ffffff;
            box-shadow: 0 8px 18px rgba(211, 47, 47, 0.24);
          }

          .ses-pol-stack {
            display: flex;
            flex-direction: column;
            gap: 18px;
          }

          .ses-pol-card {
            background: #ffffff;
            border: 1.5px solid rgba(255, 102, 0, 0.16);
            border-radius: 22px;
            padding: 26px 28px;
            box-shadow: 0 8px 24px rgba(65, 26, 5, 0.05);
          }

          .ses-pol-card-accent {
            background: linear-gradient(155deg, #fffaf5 0%, #ffefe0 100%);
            border-color: rgba(255, 102, 0, 0.3);
          }

          .ses-pol-h2 {
            margin: 0 0 12px;
            font-family: 'Orbitron', sans-serif;
            font-size: 1.06rem;
            font-weight: 700;
            color: #1f1916;
          }

          .ses-pol-p {
            margin: 0 0 12px;
            font-size: 0.93rem;
            line-height: 1.72;
            color: #463c37;
          }

          .ses-pol-p:last-child {
            margin-bottom: 0;
          }

          .ses-pol-ul {
            list-style: none;
            margin: 10px 0 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .ses-pol-li {
            display: flex;
            align-items: flex-start;
            gap: 11px;
            font-size: 0.92rem;
            line-height: 1.65;
            color: #3d332e;
          }

          .ses-pol-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: linear-gradient(135deg, #FF6600, #D32F2F);
            margin-top: 8px;
            flex-shrink: 0;
          }

          .ses-pol-info-list {
            margin-top: 14px;
            display: grid;
            grid-template-columns: 1fr;
            gap: 10px;
            font-size: 0.9rem;
            color: #382f2a;
          }

          .ses-pol-info-list a {
            color: #c63626;
            font-weight: 600;
            text-decoration: none;
          }

          .ses-pol-info-list a:hover {
            text-decoration: underline;
          }

          .ses-pol-rev {
            opacity: 0;
            transform: translateY(18px);
            transition:
              opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          }

          .ses-pol-rev.is-open {
            opacity: 1;
            transform: translateY(0);
          }

          @media (max-width: 640px) {
            .ses-pol-page {
              padding-top: 76px;
            }

            .ses-pol-container {
              padding: 18px 14px 60px;
            }

            .ses-pol-hero,
            .ses-pol-card {
              padding: 20px 18px;
              border-radius: 20px;
            }

            .ses-pol-switch-btn {
              padding: 9px 14px;
              font-size: 0.62rem;
            }
          }
        `}</style>
      </div>
    </>
  );
}

export default TermsOfService;