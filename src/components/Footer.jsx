import React, { useEffect, useRef, useState } from "react";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-scroll";

const LOGO_URL =
  "https://res.cloudinary.com/dqmkivr5i/image/upload/v1788717869/logoshreepati_fcfony.png";

const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "partners", label: "Partners" },
  { id: "contact", label: "Contact" },
];

const socialChannels = [
  {
    name: "WhatsApp",
    icon: <FaWhatsapp size={17} />,
    color: "#1ea952",
    link: "https://wa.me/919801066182",
  },
  {
    name: "Facebook",
    icon: <FaFacebook size={17} />,
    color: "#1f3ff4",
    link: "https://www.facebook.com/share/1AHWKzG6xw/",
  },
  {
    name: "Email",
    icon: <FaEnvelope size={16} />,
    color: "#D44638",
    link: "mailto:jayantkrishna@yahoo.in",
  },
  {
    name: "X (Twitter)",
    icon: <FaXTwitter size={16} />,
    color: "#1c1c1c",
    link: "https://x.com/SES_Consultancy",
  },
  {
    name: "Instagram",
    icon: <FaInstagram size={17} />,
    color: "#E1306C",
    link: "https://www.instagram.com/ses_consultancy?igsh=d2I5dmN5ZmIwcm00",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={17} />,
    color: "#0A66C2",
    link: "https://www.linkedin.com/company/shreepati-educational-services/",
  },
];

const legalLinks = [
  { name: "Privacy Policy", link: "/privacy-policy" },
  { name: "Terms of Service", link: "/terms-of-service" },
  { name: "Cookies Policy", link: "/cookies-policy" },
];

function SesLogoMark() {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="ses-ftr-logo-fallback"
    >
      <defs>
        <linearGradient
          id="sesFooterGrad"
          x1="0"
          y1="0"
          x2="52"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF6600" />
          <stop offset="55%" stopColor="#E64A19" />
          <stop offset="100%" stopColor="#D32F2F" />
        </linearGradient>
      </defs>
      <rect width="52" height="52" rx="16" fill="url(#sesFooterGrad)" />
      <path
        d="M12.5 21L26 13.5L39.5 21L26 28.5L12.5 21Z"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 24.6V31.5C18.5 34 21.8 36 26 36C30.2 36 33.5 34 33.5 31.5V24.6"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="39.5" cy="31.2" r="2.2" fill="#FFE5D0" />
    </svg>
  );
}

function Footer() {
  const footerRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});
  const [logoError, setLogoError] = useState(false);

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

    const targets = footerRef.current?.querySelectorAll("[data-rev]");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const revCls = (key) => `ses-ftr-reveal ${visibleMap[key] ? "is-open" : ""}`;

  const showCustomLogo = Boolean(LOGO_URL && LOGO_URL.trim()) && !logoError;

  return (
    <footer ref={footerRef} className="ses-ftr-section">
      <div className="ses-ftr-ambient ses-ftr-ambient-one" aria-hidden="true" />
      <div className="ses-ftr-ambient ses-ftr-ambient-two" aria-hidden="true" />

      <div className="ses-ftr-wrap">
        <div className="ses-ftr-top">
          {/* Brand Column */}
          <div
            data-rev="brand"
            style={{ transitionDelay: "60ms" }}
            className={`ses-ftr-col ${revCls("brand")}`}
          >
            <div className="ses-ftr-brand-lockup">
              {showCustomLogo ? (
                <img
                  src={LOGO_URL}
                  alt="Shreepati Educational Services Logo"
                  className="ses-ftr-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <SesLogoMark />
              )}

              <div className="ses-ftr-brand-titles">
                <span className="ses-ftr-eyebrow">Educational Consultancy</span>
                <h3 className="ses-ftr-brand-name">
                  Shreepati Educational Services
                </h3>
              </div>
            </div>

            <p className="ses-ftr-about-text">
              Empowering students and institutions with quality education,
              structured planning, and guidance. Building a brighter future
              through knowledge and mentorship.
            </p>

            <div className="ses-ftr-actions">
              <a href="tel:+919801066182" className="ses-ftr-btn-primary">
                <FaPhoneAlt size={12} />
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/919801066182"
                target="_blank"
                rel="noopener noreferrer"
                className="ses-ftr-btn-ghost"
              >
                <FaWhatsapp size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div
            data-rev="links"
            style={{ transitionDelay: "120ms" }}
            className={`ses-ftr-col ${revCls("links")}`}
          >
            <h4 className="ses-ftr-heading">Quick Links</h4>
            <ul className="ses-ftr-links">
              {navSections.map((section) => (
                <li key={section.id}>
                  <Link
                    to={section.id}
                    smooth={true}
                    duration={500}
                    className="ses-ftr-link"
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div
            data-rev="contact"
            style={{ transitionDelay: "180ms" }}
            className={`ses-ftr-col ${revCls("contact")}`}
          >
            <h4 className="ses-ftr-heading">Contact</h4>

            <div className="ses-ftr-contact-items">
              <p className="ses-ftr-contact-item">
                <span className="ses-ftr-icon-badge">
                  <FaMapMarkerAlt size={13} />
                </span>
                <span>
                  Near JD Womens College, Hari Niwas Apartement , G-01 , Nand
                  Gaon, Patna, Bihar - 800014
                </span>
              </p>

              <p className="ses-ftr-contact-item">
                <span className="ses-ftr-icon-badge">
                  <FaPhoneAlt size={13} />
                </span>
                <a href="tel:+919801066182">+91 9801066182</a>
              </p>

              <p className="ses-ftr-contact-item">
                <span className="ses-ftr-icon-badge">
                  <FaEnvelope size={13} />
                </span>
                <a href="mailto:jayantkrishna@yahoo.in">
                  jayantkrishna@yahoo.in
                </a>
              </p>
            </div>

            <div className="ses-ftr-socials">
              {socialChannels.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  style={{ color: social.color }}
                  className="ses-ftr-social"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="ses-ftr-divider" />

        <div className="ses-ftr-bottom">
          <div className="ses-ftr-legal">
            {legalLinks.map((item) => (
              <a key={item.name} href={item.link}>
                {item.name}
              </a>
            ))}
          </div>

          <p className="ses-ftr-copyright">
            &copy; {new Date().getFullYear()} Shreepati Educational Services.
            All Rights Reserved.
          </p>
        </div>
      </div>

      <style>{`
        .ses-ftr-section {
          position: relative;
          background: #fdf6f0;
          padding: 76px 24px 44px;
          font-family: 'Poppins', sans-serif;
          color: #262626;
          border-top: 2px solid rgba(255, 102, 0, 0.24);
          overflow-x: clip;
          z-index: 1;
        }

        .ses-ftr-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(72px);
          z-index: 0;
        }

        .ses-ftr-ambient-one {
          width: 300px;
          height: 300px;
          top: 15px;
          left: -75px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-ftr-ambient-two {
          width: 280px;
          height: 280px;
          bottom: 10%;
          right: -75px;
          background: rgba(211, 47, 47, 0.08);
        }

        .ses-ftr-wrap {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
        }

        .ses-ftr-top {
          display: grid;
          grid-template-columns: 1.35fr 0.85fr 1.25fr;
          gap: 44px;
          align-items: start;
        }

        .ses-ftr-brand-lockup {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 16px;
        }

        .ses-ftr-logo-img,
        .ses-ftr-logo-fallback {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          object-fit: contain;
          background: #fff;
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          padding: 5px;
          box-sizing: border-box;
          flex-shrink: 0;
          box-shadow: 0 8px 18px rgba(65, 26, 5, 0.08);
        }

        .ses-ftr-logo-fallback {
          padding: 0;
          border: none;
          box-shadow: 0 10px 22px rgba(211, 47, 47, 0.24);
        }

        .ses-ftr-brand-titles {
          min-width: 0;
        }

        .ses-ftr-eyebrow {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 3px;
        }

        .ses-ftr-brand-name {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.34rem;
          font-weight: 700;
          line-height: 1.25;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-ftr-about-text {
          margin: 0;
          max-width: 390px;
          font-size: 0.94rem;
          line-height: 1.72;
          color: #4d4d4d;
        }

        .ses-ftr-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 20px;
        }

        .ses-ftr-btn-primary,
        .ses-ftr-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 9px 16px;
          border-radius: 999px;
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }

        .ses-ftr-btn-primary {
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          box-shadow: 0 6px 16px rgba(211, 47, 47, 0.22);
        }

        .ses-ftr-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(255, 102, 0, 0.28);
        }

        .ses-ftr-btn-ghost {
          color: #9e2418;
          background: rgba(255, 255, 255, 0.82);
          border: 1.5px solid rgba(255, 102, 0, 0.34);
        }

        .ses-ftr-btn-ghost:hover {
          transform: translateY(-2px);
          background: #fff;
          border-color: #FF6600;
        }

        .ses-ftr-heading {
          margin: 0 0 18px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1c1c1c;
          position: relative;
          display: inline-block;
          padding-bottom: 8px;
        }

        .ses-ftr-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 44px;
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
        }

        .ses-ftr-links {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ses-ftr-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #383838;
          text-decoration: none;
          font-size: 0.94rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.22s ease, transform 0.22s ease;
        }

        .ses-ftr-link:hover {
          color: #FF6600;
          transform: translateX(4px);
        }

        .ses-ftr-contact-items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ses-ftr-contact-item {
          margin: 0;
          display: flex;
          align-items: flex-start;
          gap: 11px;
          font-size: 0.92rem;
          line-height: 1.6;
          color: #444;
        }

        .ses-ftr-icon-badge {
          width: 28px;
          height: 28px;
          border-radius: 9px;
          background: rgba(255, 102, 0, 0.12);
          border: 1px solid rgba(255, 102, 0, 0.25);
          color: #FF6600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .ses-ftr-contact-item a {
          color: #262626;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.22s ease;
        }

        .ses-ftr-contact-item a:hover {
          color: #FF6600;
        }

        .ses-ftr-socials {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 20px;
        }

        .ses-ftr-social {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.86);
          border: 1px solid rgba(255, 102, 0, 0.24);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 5px 14px rgba(65, 26, 5, 0.06);
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }

        .ses-ftr-social:hover {
          transform: translateY(-3px);
          background: #fff;
          box-shadow: 0 10px 20px rgba(255, 102, 0, 0.16);
        }

        .ses-ftr-divider {
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 102, 0, 0.36),
            transparent
          );
          margin: 44px 0 24px;
        }

        .ses-ftr-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ses-ftr-legal {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .ses-ftr-legal a {
          color: #555;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 500;
          transition: color 0.22s ease;
        }

        .ses-ftr-legal a:hover {
          color: #FF6600;
        }

        .ses-ftr-copyright {
          margin: 0;
          font-size: 0.88rem;
          color: #666;
        }

        .ses-ftr-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-ftr-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 900px) {
          .ses-ftr-top {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }

        @media (max-width: 600px) {
          .ses-ftr-section {
            padding: 56px 18px 36px;
          }

          .ses-ftr-brand-name {
            font-size: 1.12rem;
          }

          .ses-ftr-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;