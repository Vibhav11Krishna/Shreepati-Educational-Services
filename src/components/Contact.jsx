import React, { useEffect, useRef, useState } from "react";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const inquiryTopics = [
  "Institution Setup",
  "Affiliation & Approvals",
  "Accreditation Support",
  "Student Counselling",
];

const WEB3FORMS_ACCESS_KEY = "3e41e3eb-420e-4067-90d8-8356a75a7076";

function Contact() {
  const sectionRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [selectedTopic, setSelectedTopic] = useState("Institution Setup");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: "",
  });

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
      { threshold: 0.1 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const revCls = (key) => `ses-cnt-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const handleChange = (field) => (event) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    if (status.submitted || status.error) {
      setStatus({ submitting: false, submitted: false, error: "" });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ submitting: true, submitted: false, error: "" });

    const formData = new FormData(event.target);
    const websiteUrl =
      typeof window !== "undefined" ? window.location.href : "";

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("from_name", "Shreepati Educational Services Website");
    formData.append(
      "subject",
      `New SES Inquiry [${selectedTopic}] from ${formState.name}`
    );
    formData.append("inquiry_topic", selectedTopic);
    formData.append("website_url", websiteUrl);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ submitting: false, submitted: true, error: "" });
        setFormState({ name: "", email: "", message: "" });
      } else {
        setStatus({
          submitting: false,
          submitted: false,
          error: data.message || "Failed to send inquiry. Please try again.",
        });
      }
    } catch (err) {
      setStatus({
        submitting: false,
        submitted: false,
        error: "Network error. Please check your connection and try again.",
      });
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="ses-cnt-section">
      <div className="ses-cnt-ambient ses-cnt-ambient-one" aria-hidden="true" />
      <div className="ses-cnt-ambient ses-cnt-ambient-two" aria-hidden="true" />

      <div className="ses-cnt-wrap">
        <header data-rev="top" className={`ses-cnt-banner ${revCls("top")}`}>
          <div className="ses-cnt-banner-left">
            <span className="ses-cnt-eyebrow">Direct Desk &amp; Offices</span>
            <h2 className="ses-cnt-heading">
              Contact <span>Us</span>
            </h2>
            <p className="ses-cnt-lead">
              Connect with Shreepati Educational Services for school and college
              setup, regulatory approvals, accreditation guidance, and
              counselling support in Patna.
            </p>
          </div>

          <div className="ses-cnt-stats-strip">
            <div className="ses-cnt-stat-box">
              <strong>02</strong>
              <span>Patna Offices</span>
            </div>
            <div className="ses-cnt-stat-box">
              <strong>02</strong>
              <span>Direct Lines</span>
            </div>
            <div className="ses-cnt-stat-box">
              <strong>05</strong>
              <span>Channels</span>
            </div>
          </div>
        </header>

        <div className="ses-cnt-layout">
          {/* Left: Reach Us */}
          <aside
            data-rev="reach"
            style={{
              transitionDelay: "60ms",
              "--accent": "#FF6600",
              "--card-bg": "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
            }}
            className={`ses-cnt-card ses-cnt-side-card ${revCls("reach")}`}
          >
            <span className="ses-cnt-shine" aria-hidden="true" />

            <div className="ses-cnt-card-head">
              <span className="ses-cnt-num">#01</span>
              <span className="ses-cnt-chip">Direct Support</span>
            </div>

            <h3>Reach Us</h3>
            <p className="ses-cnt-card-sub">
              Call, email, or message our team directly for consultancy queries.
            </p>

            <div className="ses-cnt-info-list">
              <a
                href="mailto:jayantkrishna@yahoo.in"
                className="ses-cnt-info-row"
              >
                <span className="ses-cnt-row-icon">
                  <FaEnvelope size={14} />
                </span>
                <span>jayantkrishna@yahoo.in</span>
              </a>

              <a href="tel:+919801066182" className="ses-cnt-info-row">
                <span className="ses-cnt-row-icon">
                  <FaPhoneAlt size={14} />
                </span>
                <span>+91 9801066182</span>
              </a>

              <a href="tel:+919334774083" className="ses-cnt-info-row">
                <span className="ses-cnt-row-icon">
                  <FaPhoneAlt size={14} />
                </span>
                <span>+91 9334774083</span>
              </a>
            </div>

            <div className="ses-cnt-social-box">
              <span className="ses-cnt-social-label">Connect Online</span>
              <div className="ses-cnt-social-row">
                <a
                  href="https://wa.me/919801066182"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="ses-cnt-social-btn is-wa"
                >
                  <FaWhatsapp size={18} />
                </a>
                <a
                  href="https://x.com/SES_Consultancy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="ses-cnt-social-btn is-x"
                >
                  <FaXTwitter size={17} />
                </a>
                <a
                  href="https://www.instagram.com/ses_consultancy?igsh=d2I5dmN5ZmIwcm00"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="ses-cnt-social-btn is-ig"
                >
                  <FaInstagram size={18} />
                </a>
                <a
                  href="tel:+919801066182"
                  aria-label="Call Phone"
                  className="ses-cnt-social-btn is-call"
                >
                  <FaPhoneAlt size={16} />
                </a>
                <a
                  href="mailto:jayantkrishna@yahoo.in"
                  aria-label="Send Email"
                  className="ses-cnt-social-btn is-mail"
                >
                  <FaEnvelope size={17} />
                </a>
              </div>
            </div>
          </aside>

          {/* Center: Inquiry Form */}
          <div
            data-rev="form"
            style={{
              transitionDelay: "140ms",
              "--accent": "#D32F2F",
              "--card-bg": "linear-gradient(155deg, #fffaf5 0%, #fff0e4 100%)",
            }}
            className={`ses-cnt-card ses-cnt-form-card ${revCls("form")}`}
          >
            <span className="ses-cnt-shine" aria-hidden="true" />

            <div className="ses-cnt-card-head">
              <span className="ses-cnt-num">#02</span>
              <span className="ses-cnt-chip">{selectedTopic}</span>
            </div>

            <h3>Send an Inquiry</h3>
            <p className="ses-cnt-card-sub">
              Select a focus area and share your requirement with our experts.
            </p>

            <div
              className="ses-cnt-topic-pills"
              role="group"
              aria-label="Select inquiry topic"
            >
              {inquiryTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={selectedTopic === topic ? "is-active" : ""}
                >
                  {topic}
                </button>
              ))}
            </div>

            {status.submitted && (
              <div className="ses-cnt-notice" role="status">
                <FaCheckCircle size={15} />
                <span>
                  Thank you! Your inquiry under <strong>{selectedTopic}</strong>{" "}
                  has been sent successfully.
                </span>
              </div>
            )}

            {status.error && (
              <div className="ses-cnt-notice ses-cnt-notice-error" role="alert">
                <FaExclamationCircle size={15} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="ses-cnt-form">
              <div className="ses-cnt-field-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={handleChange("name")}
                  required
                  disabled={status.submitting}
                  className="ses-cnt-input"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formState.email}
                  onChange={handleChange("email")}
                  required
                  disabled={status.submitting}
                  className="ses-cnt-input"
                />
              </div>

              <textarea
                rows="5"
                name="message"
                placeholder="Your Message"
                value={formState.message}
                onChange={handleChange("message")}
                required
                disabled={status.submitting}
                className="ses-cnt-input ses-cnt-textarea"
              />

              <button
                type="submit"
                disabled={status.submitting}
                className="ses-cnt-submit-btn"
              >
                <FaPaperPlane size={14} />
                <span>
                  {status.submitting ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          </div>

          {/* Right: Locations */}
          <aside
            data-rev="locations"
            style={{
              transitionDelay: "220ms",
              "--accent": "#E09600",
              "--card-bg": "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
            }}
            className={`ses-cnt-card ses-cnt-side-card ${revCls("locations")}`}
          >
            <span className="ses-cnt-shine" aria-hidden="true" />

            <div className="ses-cnt-card-head">
              <span className="ses-cnt-num">#03</span>
              <span className="ses-cnt-chip">Patna, Bihar</span>
            </div>

            <h3>Our Locations</h3>
            <p className="ses-cnt-card-sub">
              Visit our office addresses in Patna for in-person consultations.
            </p>

            <div className="ses-cnt-loc-list">
              <div className="ses-cnt-loc-box">
                <span className="ses-cnt-loc-tag">Office 01</span>
                <p>
                  <FaMapMarkerAlt className="ses-cnt-pin" />
                  <span>
                    Near JD Women&apos;s College, Hari Niwas Apartement , G-01 ,
                    Nand Gaon, Patna, Bihar - 800014
                  </span>
                </p>
              </div>

              <div className="ses-cnt-loc-box">
                <span className="ses-cnt-loc-tag">Office 02</span>
                <p>
                  <FaMapMarkerAlt className="ses-cnt-pin" />
                  <span>
                    Near RPS Law College, Malti Kunj (Satya Sai Niwas Pvt.Ltd),
                    Flat No: 403, Patna, Bihar
                  </span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .ses-cnt-section {
          position: relative;
          background: #fdf6f0;
          padding: 104px 24px 92px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-cnt-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
          animation: sesCntFloatGlow 9s ease-in-out infinite alternate;
        }

        .ses-cnt-ambient-one {
          width: 340px;
          height: 340px;
          top: 50px;
          right: -90px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-cnt-ambient-two {
          width: 310px;
          height: 310px;
          bottom: 10%;
          left: -80px;
          background: rgba(211, 47, 47, 0.08);
          animation-delay: -4s;
        }

        @keyframes sesCntFloatGlow {
          0% {
            transform: translateY(0px) scale(1);
          }
          100% {
            transform: translateY(-22px) scale(1.06);
          }
        }

        .ses-cnt-wrap {
          position: relative;
          z-index: 1;
          max-width: 1360px;
          margin: 0 auto;
        }

        .ses-cnt-banner {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          padding-bottom: 26px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 36px;
        }

        .ses-cnt-banner-left {
          max-width: 740px;
        }

        .ses-cnt-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 8px;
        }

        .ses-cnt-heading {
          margin: 0 0 12px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 2.85rem);
          color: #1c1c1c;
          line-height: 1.15;
        }

        .ses-cnt-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-cnt-lead {
          margin: 0;
          font-size: 1rem;
          line-height: 1.72;
          color: #4c4c4c;
        }

        .ses-cnt-stats-strip {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ses-cnt-stat-box {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          border-radius: 16px;
          padding: 14px 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(70, 28, 4, 0.07);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .ses-cnt-stat-box:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 14px 26px rgba(255, 102, 0, 0.16);
        }

        .ses-cnt-stat-box strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.4rem;
          color: #FF6600;
          line-height: 1.1;
        }

        .ses-cnt-stat-box span {
          font-size: 0.78rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-cnt-layout {
          display: grid;
          grid-template-columns: minmax(280px, 1fr) minmax(420px, 1.55fr) minmax(280px, 1fr);
          gap: 26px;
          align-items: stretch;
        }

        .ses-cnt-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 22px;
          padding: 26px 26px 28px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          box-shadow: 0 12px 28px rgba(65, 26, 5, 0.08);
          display: flex;
          flex-direction: column;
          transition:
            transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.36s ease,
            border-color 0.3s ease;
        }

        .ses-cnt-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent, #FF6600);
          box-shadow: 0 22px 40px color-mix(in srgb, var(--accent, #FF6600) 22%, transparent);
        }

        .ses-cnt-shine {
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

        .ses-cnt-card:hover .ses-cnt-shine {
          left: 145%;
        }

        .ses-cnt-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }

        .ses-cnt-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-cnt-chip {
          font-size: 0.73rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(255, 102, 0, 0.22);
          padding: 4px 12px;
          border-radius: 999px;
        }

        .ses-cnt-card h3 {
          margin: 0 0 6px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.28rem;
          color: #1c1c1c;
          line-height: 1.25;
        }

        .ses-cnt-card-sub {
          margin: 0 0 20px;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #525252;
        }

        .ses-cnt-info-list {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .ses-cnt-info-row {
          display: flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          color: #262626;
          font-size: 0.92rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.22);
          border-radius: 14px;
          padding: 11px 14px;
          transition: transform 0.22s ease, background 0.22s ease, color 0.22s ease;
        }

        .ses-cnt-info-row:hover {
          transform: translateX(4px);
          background: #fff;
          color: #FF6600;
        }

        .ses-cnt-row-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ses-cnt-social-box {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px dashed rgba(255, 102, 0, 0.26);
        }

        .ses-cnt-social-label {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #9e2418;
          margin-bottom: 12px;
        }

        .ses-cnt-social-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }

        .ses-cnt-social-btn {
          width: 42px;
          height: 42px;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.86);
          border: 1px solid rgba(255, 102, 0, 0.24);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 5px 12px rgba(0, 0, 0, 0.06);
          transition: transform 0.24s ease, box-shadow 0.24s ease;
        }

        .ses-cnt-social-btn:hover {
          transform: translateY(-3px) scale(1.06);
          box-shadow: 0 10px 18px rgba(255, 102, 0, 0.18);
        }

        .ses-cnt-social-btn.is-wa { color: #1ea952; }
        .ses-cnt-social-btn.is-x { color: #1c1c1c; }
        .ses-cnt-social-btn.is-ig { color: #E1306C; }
        .ses-cnt-social-btn.is-call { color: #FF6600; }
        .ses-cnt-social-btn.is-mail { color: #D32F2F; }

        .ses-cnt-topic-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }

        .ses-cnt-topic-pills button {
          border: 1.5px solid rgba(211, 47, 47, 0.26);
          background: rgba(255, 255, 255, 0.78);
          color: #444;
          font-family: inherit;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 6px 13px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .ses-cnt-topic-pills button:hover {
          border-color: #FF6600;
          color: #FF6600;
          background: #fff;
        }

        .ses-cnt-topic-pills button.is-active {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 5px 14px rgba(211, 47, 47, 0.22);
        }

        .ses-cnt-notice {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 15px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.9);
          border: 1.5px solid rgba(255, 102, 0, 0.36);
          color: #1b6e35;
          font-size: 0.86rem;
          margin-bottom: 14px;
        }

        .ses-cnt-notice-error {
          border-color: rgba(211, 47, 47, 0.45);
          color: #b71c1c;
        }

        .ses-cnt-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
          flex: 1;
        }

        .ses-cnt-field-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .ses-cnt-input {
          width: 100%;
          box-sizing: border-box;
          padding: 14px 16px;
          border-radius: 14px;
          border: 1.5px solid rgba(255, 102, 0, 0.24);
          background: rgba(255, 255, 255, 0.88);
          font-family: inherit;
          font-size: 0.94rem;
          color: #262626;
          transition: border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }

        .ses-cnt-input:focus {
          outline: none;
          background: #fff;
          border-color: #FF6600;
          box-shadow: 0 0 0 4px rgba(255, 102, 0, 0.14);
        }

        .ses-cnt-input:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .ses-cnt-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .ses-cnt-submit-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 24px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 10px 22px rgba(211, 47, 47, 0.24);
          transition: transform 0.24s ease, box-shadow 0.24s ease, opacity 0.24s ease;
        }

        .ses-cnt-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 15px 28px rgba(255, 102, 0, 0.32);
        }

        .ses-cnt-submit-btn:disabled {
          opacity: 0.75;
          cursor: not-allowed;
        }

        .ses-cnt-loc-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          flex: 1;
        }

        .ses-cnt-loc-box {
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(224, 150, 0, 0.28);
          border-radius: 16px;
          padding: 14px 16px;
        }

        .ses-cnt-loc-tag {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #9e2418;
          margin-bottom: 6px;
        }

        .ses-cnt-loc-box p {
          margin: 0;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.9rem;
          line-height: 1.58;
          color: #363636;
        }

        .ses-cnt-pin {
          color: #D32F2F;
          margin-top: 4px;
          flex-shrink: 0;
        }

        .ses-cnt-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-cnt-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 1120px) {
          .ses-cnt-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 720px) {
          .ses-cnt-section {
            padding: 76px 16px 68px;
          }

          .ses-cnt-field-grid {
            grid-template-columns: 1fr;
          }

          .ses-cnt-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
}

export default Contact;