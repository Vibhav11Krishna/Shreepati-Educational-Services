import React, { useEffect, useRef, useState } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const inquiryTopics = [
  "Institution Setup",
  "Affiliation",
  "Accreditation",
  "Counselling",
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
      { threshold: 0.06 }
    );

    const targets = sectionRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const revCls = (key) => `ses-mcnt-reveal ${visibleMap[key] ? "is-open" : ""}`;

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
    <section id="contact" ref={sectionRef} className="ses-mcnt-section">
      <div className="ses-mcnt-ambient ses-mcnt-ambient-one" aria-hidden="true" />
      <div className="ses-mcnt-ambient ses-mcnt-ambient-two" aria-hidden="true" />

      <div className="ses-mcnt-wrap">
        <header data-rev="top" className={`ses-mcnt-banner ${revCls("top")}`}>
          <span className="ses-mcnt-eyebrow">Direct Desk &amp; Offices</span>
          <h2 className="ses-mcnt-heading">
            Contact <span>Us</span>
          </h2>
          <p className="ses-mcnt-lead">
            Reach Shreepati Educational Services for school and college setup,
            approvals, accreditation, and counselling guidance.
          </p>

          <div className="ses-mcnt-stats">
            <div className="ses-mcnt-stat">
              <strong>02</strong>
              <span>Offices</span>
            </div>
            <div className="ses-mcnt-stat">
              <strong>02</strong>
              <span>Helplines</span>
            </div>
            <div className="ses-mcnt-stat">
              <strong>05</strong>
              <span>Channels</span>
            </div>
          </div>
        </header>

        <div className="ses-mcnt-stack">
          {/* Reach Us */}
          <div
            data-rev="reach"
            style={{
              transitionDelay: "60ms",
              "--accent": "#FF6600",
              "--card-bg": "linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%)",
            }}
            className={`ses-mcnt-card ${revCls("reach")}`}
          >
            <span className="ses-mcnt-shine" aria-hidden="true" />

            <div className="ses-mcnt-card-head">
              <span className="ses-mcnt-num">#01</span>
              <span className="ses-mcnt-chip">Direct Support</span>
            </div>

            <h3>Reach Us</h3>
            <p className="ses-mcnt-card-sub">
              Tap an option below to email or call our team directly.
            </p>

            <div className="ses-mcnt-links">
              <a
                href="mailto:jayantkrishna@yahoo.in"
                className="ses-mcnt-link-row"
              >
                <span className="ses-mcnt-row-icon">
                  <FaEnvelope size={13} />
                </span>
                <span>jayantkrishna@yahoo.in</span>
              </a>

              <a href="tel:+919801066182" className="ses-mcnt-link-row">
                <span className="ses-mcnt-row-icon">
                  <FaPhoneAlt size={13} />
                </span>
                <span>+91 9801066182</span>
              </a>

              <a href="tel:+919334774083" className="ses-mcnt-link-row">
                <span className="ses-mcnt-row-icon">
                  <FaPhoneAlt size={13} />
                </span>
                <span>+91 9334774083</span>
              </a>
            </div>

            <div className="ses-mcnt-social-wrap">
              <span className="ses-mcnt-social-label">Connect Online</span>
              <div className="ses-mcnt-social-row">
                <a
                  href="https://wa.me/919801066182"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="ses-mcnt-social-btn is-wa"
                >
                  <FaWhatsapp size={17} />
                </a>
                <a
                  href="https://www.instagram.com/ses_consultancy?igsh=d2I5dmN5ZmIwcm00"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="ses-mcnt-social-btn is-ig"
                >
                  <FaInstagram size={17} />
                </a>
                <a
                  href="https://x.com/SES_Consultancy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="ses-mcnt-social-btn is-x"
                >
                  <FaXTwitter size={16} />
                </a>
                <a
                  href="mailto:jayantkrishna@yahoo.in"
                  aria-label="Email"
                  className="ses-mcnt-social-btn is-mail"
                >
                  <FaEnvelope size={16} />
                </a>
                <a
                  href="tel:+919801066182"
                  aria-label="Call Phone"
                  className="ses-mcnt-social-btn is-call"
                >
                  <FaPhoneAlt size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            data-rev="form"
            style={{
              transitionDelay: "120ms",
              "--accent": "#D32F2F",
              "--card-bg": "linear-gradient(155deg, #fffaf5 0%, #fff0e4 100%)",
            }}
            className={`ses-mcnt-card ${revCls("form")}`}
          >
            <span className="ses-mcnt-shine" aria-hidden="true" />

            <div className="ses-mcnt-card-head">
              <span className="ses-mcnt-num">#02</span>
              <span className="ses-mcnt-chip">{selectedTopic}</span>
            </div>

            <h3>Send an Inquiry</h3>
            <p className="ses-mcnt-card-sub">
              Pick a topic and send your message.
            </p>

            <div
              className="ses-mcnt-topics"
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
              <div className="ses-mcnt-notice" role="status">
                <FaCheckCircle size={14} />
                <span>
                  Inquiry sent under <strong>{selectedTopic}</strong>. We will
                  follow up soon.
                </span>
              </div>
            )}

            {status.error && (
              <div className="ses-mcnt-notice ses-mcnt-notice-error" role="alert">
                <FaExclamationCircle size={14} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="ses-mcnt-form">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formState.name}
                onChange={handleChange("name")}
                required
                disabled={status.submitting}
                className="ses-mcnt-input"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formState.email}
                onChange={handleChange("email")}
                required
                disabled={status.submitting}
                className="ses-mcnt-input"
              />
              <textarea
                rows="4"
                name="message"
                placeholder="Your Message"
                value={formState.message}
                onChange={handleChange("message")}
                required
                disabled={status.submitting}
                className="ses-mcnt-input ses-mcnt-textarea"
              />
              <button
                type="submit"
                disabled={status.submitting}
                className="ses-mcnt-submit-btn"
              >
                <FaPaperPlane size={13} />
                <span>
                  {status.submitting ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          </div>

          {/* Locations */}
          <div
            data-rev="locations"
            style={{
              transitionDelay: "180ms",
              "--accent": "#E09600",
              "--card-bg": "linear-gradient(155deg, #fffaf0 0%, #ffedc4 100%)",
            }}
            className={`ses-mcnt-card ${revCls("locations")}`}
          >
            <span className="ses-mcnt-shine" aria-hidden="true" />

            <div className="ses-mcnt-card-head">
              <span className="ses-mcnt-num">#03</span>
              <span className="ses-mcnt-chip">Patna, Bihar</span>
            </div>

            <h3>Our Locations</h3>
            <p className="ses-mcnt-card-sub">
              Visit our office addresses in Patna.
            </p>

            <div className="ses-mcnt-loc-list">
              <div className="ses-mcnt-loc-box">
                <span className="ses-mcnt-loc-tag">Office 01</span>
                <p>
                  <FaMapMarkerAlt className="ses-mcnt-pin" />
                  <span>
                    Near JD Women&apos;s College, Hari Niwas Apartement , G-01 ,
                    Nand Gaon, Patna, Bihar - 800014
                  </span>
                </p>
              </div>

              <div className="ses-mcnt-loc-box">
                <span className="ses-mcnt-loc-tag">Office 02</span>
                <p>
                  <FaMapMarkerAlt className="ses-mcnt-pin" />
                  <span>
                    Near RPS Law College, Malti Kunj (Satya Sai Niwas Pvt.
                    Ltd.), Flat No: 403, Patna, Bihar
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ses-mcnt-section {
          position: relative;
          background: #fdf6f0;
          padding: 64px 16px 72px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          overflow-x: clip;
        }

        .ses-mcnt-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          z-index: 0;
        }

        .ses-mcnt-ambient-one {
          width: 220px;
          height: 220px;
          top: 30px;
          right: -60px;
          background: rgba(255, 102, 0, 0.12);
        }

        .ses-mcnt-ambient-two {
          width: 200px;
          height: 200px;
          bottom: 14%;
          left: -60px;
          background: rgba(211, 47, 47, 0.08);
        }

        .ses-mcnt-wrap {
          position: relative;
          z-index: 1;
          max-width: 540px;
          margin: 0 auto;
        }

        .ses-mcnt-banner {
          padding-bottom: 20px;
          border-bottom: 2px solid rgba(255, 102, 0, 0.22);
          margin-bottom: 22px;
          text-align: left;
        }

        .ses-mcnt-eyebrow {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 6px;
        }

        .ses-mcnt-heading {
          margin: 0 0 10px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 1.75rem;
          color: #1c1c1c;
          line-height: 1.18;
        }

        .ses-mcnt-heading span {
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-mcnt-lead {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #4c4c4c;
        }

        .ses-mcnt-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 16px;
        }

        .ses-mcnt-stat {
          background: linear-gradient(155deg, #fff8f2 0%, #ffe9d6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.3);
          border-radius: 14px;
          padding: 10px 8px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(70, 28, 4, 0.06);
        }

        .ses-mcnt-stat strong {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.12rem;
          color: #FF6600;
          line-height: 1.15;
        }

        .ses-mcnt-stat span {
          font-size: 0.7rem;
          font-weight: 600;
          color: #5a5a5a;
        }

        .ses-mcnt-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .ses-mcnt-card {
          position: relative;
          overflow: hidden;
          background: var(--card-bg, linear-gradient(155deg, #fff6ee 0%, #ffe6d0 100%));
          border-radius: 18px;
          border: 1.5px solid color-mix(in srgb, var(--accent, #FF6600) 34%, transparent);
          border-left: 5px solid var(--accent, #FF6600);
          padding: 18px;
          box-shadow: 0 10px 24px rgba(65, 26, 5, 0.08);
          text-align: left;
        }

        .ses-mcnt-shine {
          position: absolute;
          top: 0;
          left: -120%;
          width: 55%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            transparent
          );
          transform: skewX(-20deg);
          transition: left 0.65s ease;
          pointer-events: none;
        }

        .ses-mcnt-card:hover .ses-mcnt-shine {
          left: 145%;
        }

        .ses-mcnt-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
        }

        .ses-mcnt-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent, #FF6600);
        }

        .ses-mcnt-chip {
          font-size: 0.7rem;
          font-weight: 600;
          color: #4a4a4a;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.2);
          padding: 3px 10px;
          border-radius: 999px;
        }

        .ses-mcnt-card h3 {
          margin: 0 0 4px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.15rem;
          color: #1c1c1c;
        }

        .ses-mcnt-card-sub {
          margin: 0 0 16px;
          font-size: 0.86rem;
          line-height: 1.55;
          color: #4c4c4c;
        }

        .ses-mcnt-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ses-mcnt-link-row {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #262626;
          font-size: 0.88rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 102, 0, 0.22);
          border-radius: 13px;
          padding: 10px 12px;
        }

        .ses-mcnt-row-icon {
          width: 30px;
          height: 30px;
          border-radius: 9px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          color: #fff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ses-mcnt-social-wrap {
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px dashed rgba(255, 102, 0, 0.24);
        }

        .ses-mcnt-social-label {
          display: block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #9e2418;
          margin-bottom: 10px;
        }

        .ses-mcnt-social-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .ses-mcnt-social-btn {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.86);
          border: 1px solid rgba(255, 102, 0, 0.24);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
        }

        .ses-mcnt-social-btn.is-wa { color: #1ea952; }
        .ses-mcnt-social-btn.is-ig { color: #E1306C; }
        .ses-mcnt-social-btn.is-x { color: #0d8ff3; }
        .ses-mcnt-social-btn.is-mail { color: #FF6600; }
        .ses-mcnt-social-btn.is-call { color: #D32F2F; }

        .ses-mcnt-topics {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 14px;
        }

        .ses-mcnt-topics button {
          border: 1.5px solid rgba(211, 47, 47, 0.24);
          background: rgba(255, 255, 255, 0.78);
          color: #444;
          font-family: inherit;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 5px 11px;
          border-radius: 999px;
          cursor: pointer;
        }

        .ses-mcnt-topics button.is-active {
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          border-color: transparent;
          color: #fff;
        }

        .ses-mcnt-notice {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(255, 102, 0, 0.34);
          color: #1b6e35;
          font-size: 0.82rem;
          margin-bottom: 12px;
        }

        .ses-mcnt-notice-error {
          border-color: rgba(211, 47, 47, 0.45);
          color: #b71c1c;
        }

        .ses-mcnt-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ses-mcnt-input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border-radius: 13px;
          border: 1.5px solid rgba(255, 102, 0, 0.24);
          background: rgba(255, 255, 255, 0.88);
          font-family: inherit;
          font-size: 0.92rem;
          color: #262626;
        }

        .ses-mcnt-input:focus {
          outline: none;
          background: #fff;
          border-color: #FF6600;
          box-shadow: 0 0 0 3px rgba(255, 102, 0, 0.14);
        }

        .ses-mcnt-input:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .ses-mcnt-textarea {
          resize: vertical;
          min-height: 104px;
        }

        .ses-mcnt-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 13px 20px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          color: #fff;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.1px;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.24);
        }

        .ses-mcnt-submit-btn:disabled {
          opacity: 0.75;
          cursor: not-allowed;
        }

        .ses-mcnt-loc-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ses-mcnt-loc-box {
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(224, 150, 0, 0.28);
          border-radius: 14px;
          padding: 12px 14px;
        }

        .ses-mcnt-loc-tag {
          display: inline-block;
          font-size: 0.66rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: #9e2418;
          margin-bottom: 5px;
        }

        .ses-mcnt-loc-box p {
          margin: 0;
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 0.86rem;
          line-height: 1.55;
          color: #363636;
        }

        .ses-mcnt-pin {
          color: #D32F2F;
          margin-top: 3px;
          flex-shrink: 0;
        }

        .ses-mcnt-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-mcnt-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}

export default Contact;