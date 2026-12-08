import React, { useEffect, useRef, useState } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const LOGO_URL =
  "https://res.cloudinary.com/dqmkivr5i/image/upload/v1788717869/logoshreepati_fcfony.png";

const navLinks = ["Home", "About", "Services", "Projects", "Partners", "Contact"];

const socialChannels = [
  {
    name: "WhatsApp",
    icon: <FaWhatsapp size={17} />,
    color: "#25D366",
    href: "https://wa.me/919801066182",
    external: true,
  },
  {
    name: "Instagram",
    icon: <FaInstagram size={17} />,
    color: "#E1306C",
    href: "https://www.instagram.com/ses_consultancy?igsh=d2I5dmN5ZmIwcm00",
    external: true,
  },
  {
    name: "X (Twitter)",
    icon: <FaXTwitter size={16} />,
    color: "#1c1c1c",
    href: "https://x.com/SES_Consultancy",
    external: true,
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={17} />,
    color: "#0A66C2",
    href: "https://www.linkedin.com/company/shreepati-educational-services/",
    external: true,
  },
  {
    name: "Email",
    icon: <FaEnvelope size={16} />,
    color: "#FF6600",
    href: "mailto:jayantkrishna@yahoo.in",
    external: false,
  },
  {
    name: "Facebook",
    icon: <FaFacebook size={17} />,
    color: "#4b14e3",
    href: "https://www.facebook.com/share/1AHWKzG6xw/",
    external: true,
  },
];

const legalLinks = [
  { name: "Privacy Policy", link: "/privacy-policy" },
  { name: "Terms of Service", link: "/terms-of-service" },
  { name: "Cookies Policy", link: "/cookies-policy" },
];

const Footer = () => {
  const footerRef = useRef(null);
  const [visibleMap, setVisibleMap] = useState({});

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

  const revCls = (key) => `ses-rftr-reveal ${visibleMap[key] ? "is-open" : ""}`;

  return (
    <footer ref={footerRef} className="ses-rftr-section">
      <div className="ses-rftr-ambient ses-rftr-ambient-one" aria-hidden="true" />
      <div className="ses-rftr-ambient ses-rftr-ambient-two" aria-hidden="true" />

      <div className="ses-rftr-wrap">
        <div className="ses-rftr-top">
          {/* Left Section - Company Info & Logo */}
          <div
            data-rev="brand"
            style={{ transitionDelay: "60ms" }}
            className={`ses-rftr-col ${revCls("brand")}`}
          >
            <div className="ses-rftr-brand-row">
              <img
                src={LOGO_URL}
                alt="Shreepati Educational Services Logo"
                className="ses-rftr-logo"
              />
              <div>
                <span className="ses-rftr-eyebrow">Educational Consultancy</span>
                <h3 className="ses-rftr-brand-title">
                  Shreepati Educational Services
                </h3>
              </div>
            </div>

            <p className="ses-rftr-desc">
              Empowering students with quality education and guidance for a
              brighter future.
            </p>

            <div className="ses-rftr-cta-row">
              <a href="tel:+919801066182" className="ses-rftr-btn-main">
                <FaPhoneAlt size={12} />
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/919801066182"
                target="_blank"
                rel="noopener noreferrer"
                className="ses-rftr-btn-sub"
              >
                <FaWhatsapp size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div
            data-rev="links"
            style={{ transitionDelay: "120ms" }}
            className={`ses-rftr-col ${revCls("links")}`}
          >
            <h4 className="ses-rftr-heading">Quick Links</h4>
            <ul className="ses-rftr-links">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="ses-rftr-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section - Contact Info */}
          <div
            data-rev="contact"
            style={{ transitionDelay: "180ms" }}
            className={`ses-rftr-col ${revCls("contact")}`}
          >
            <h4 className="ses-rftr-heading">Contact</h4>

            <div className="ses-rftr-contact-list">
              <p className="ses-rftr-contact-item">
                <span className="ses-rftr-icon-box">
                  <FaMapMarkerAlt size={13} />
                </span>
                <span>
                  Near JD Womens College, Hari Niwas Apartement , G-01 , Nand
                  Gaon, Patna, Bihar - 800014
                </span>
              </p>

              <p className="ses-rftr-contact-item">
                <span className="ses-rftr-icon-box">
                  <FaPhoneAlt size={13} />
                </span>
                <a href="tel:+919801066182">+91 9801066182</a>
              </p>

              <p className="ses-rftr-contact-item">
                <span className="ses-rftr-icon-box">
                  <FaEnvelope size={13} />
                </span>
                <a href="mailto:jayantkrishna@yahoo.in">
                  jayantkrishna@yahoo.in
                </a>
              </p>
            </div>

            <div className="ses-rftr-socials">
              {socialChannels.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  style={{ color: item.color }}
                  className="ses-rftr-social-link"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="ses-rftr-divider" />

        {/* Bottom Footer Section */}
        <div
          data-rev="bottom"
          style={{ transitionDelay: "220ms" }}
          className={`ses-rftr-bottom ${revCls("bottom")}`}
        >
          <p className="ses-rftr-copy">
            &copy; {new Date().getFullYear()} Shreepati Educational Services.
            All rights reserved.
          </p>

          <div className="ses-rftr-legal">
            {legalLinks.map((item) => (
              <a key={item.name} href={item.link}>
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ses-rftr-section {
          position: relative;
          background: #fdf6f0;
          color: #262626;
          padding: 68px 24px 40px;
          font-family: 'Poppins', sans-serif;
          border-top: 2px solid rgba(255, 102, 0, 0.22);
          overflow-x: clip;
          z-index: 1;
        }

        .ses-rftr-ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          z-index: 0;
        }

        .ses-rftr-ambient-one {
          width: 280px;
          height: 280px;
          top: 15px;
          left: -70px;
          background: rgba(255, 102, 0, 0.11);
        }

        .ses-rftr-ambient-two {
          width: 260px;
          height: 260px;
          bottom: 10%;
          right: -70px;
          background: rgba(211, 47, 47, 0.08);
        }

        .ses-rftr-wrap {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
        }

        .ses-rftr-top {
          display: grid;
          grid-template-columns: 1.35fr 0.85fr 1.25fr;
          gap: 40px;
          align-items: start;
          text-align: left;
        }

        .ses-rftr-brand-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 14px;
        }

        .ses-rftr-logo {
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

        .ses-rftr-eyebrow {
          display: block;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #D32F2F;
          margin-bottom: 3px;
        }

        .ses-rftr-brand-title {
          margin: 0;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          line-height: 1.25;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-rftr-desc {
          margin: 0;
          max-width: 390px;
          font-size: 0.94rem;
          line-height: 1.68;
          color: #4d4d4d;
        }

        .ses-rftr-cta-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 18px;
        }

        .ses-rftr-btn-main,
        .ses-rftr-btn-sub {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 9px 15px;
          border-radius: 999px;
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }

        .ses-rftr-btn-main {
          color: #fff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          box-shadow: 0 6px 14px rgba(211, 47, 47, 0.2);
        }

        .ses-rftr-btn-main:hover {
          transform: translateY(-2px);
        }

        .ses-rftr-btn-sub {
          color: #9e2418;
          background: rgba(255, 255, 255, 0.84);
          border: 1.5px solid rgba(255, 102, 0, 0.34);
        }

        .ses-rftr-btn-sub:hover {
          transform: translateY(-2px);
          background: #fff;
          border-color: #FF6600;
        }

        .ses-rftr-heading {
          margin: 0 0 16px;
          font-family: 'Orbitron', sans-serif;
          font-size: 1.02rem;
          font-weight: 700;
          color: #1c1c1c;
          position: relative;
          display: inline-block;
          padding-bottom: 8px;
        }

        .ses-rftr-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 42px;
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
        }

        .ses-rftr-links {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .ses-rftr-link {
          display: inline-block;
          color: #383838;
          text-decoration: none;
          font-size: 0.93rem;
          font-weight: 500;
          transition: color 0.22s ease, transform 0.22s ease;
        }

        .ses-rftr-link:hover {
          color: #FF6600;
          transform: translateX(4px);
        }

        .ses-rftr-contact-list {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .ses-rftr-contact-item {
          margin: 0;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.91rem;
          line-height: 1.58;
          color: #444;
        }

        .ses-rftr-icon-box {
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

        .ses-rftr-contact-item a {
          color: #262626;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.22s ease;
        }

        .ses-rftr-contact-item a:hover {
          color: #FF6600;
        }

        .ses-rftr-socials {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 18px;
        }

        .ses-rftr-social-link {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(255, 102, 0, 0.24);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 5px 12px rgba(65, 26, 5, 0.06);
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }

        .ses-rftr-social-link:hover {
          transform: translateY(-3px);
          background: #fff;
          box-shadow: 0 9px 18px rgba(255, 102, 0, 0.16);
        }

        .ses-rftr-divider {
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 102, 0, 0.35),
            transparent
          );
          margin: 40px 0 22px;
        }

        .ses-rftr-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .ses-rftr-copy {
          margin: 0;
          color: #5a5a5a;
          font-size: 0.86rem;
        }

        .ses-rftr-legal {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          align-items: center;
        }

        .ses-rftr-legal a {
          color: #4c4c4c;
          text-decoration: none;
          font-size: 0.86rem;
          font-weight: 500;
          transition: color 0.22s ease;
        }

        .ses-rftr-legal a:hover {
          color: #FF6600;
        }

        .ses-rftr-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-rftr-reveal.is-open {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 900px) {
          .ses-rftr-top {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .ses-rftr-links {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 10px 14px;
          }
        }

        @media (max-width: 600px) {
          .ses-rftr-section {
            padding: 52px 16px 34px;
          }

          .ses-rftr-brand-title {
            font-size: 1.08rem;
          }

          .ses-rftr-links {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ses-rftr-socials {
            gap: 8px;
          }

          .ses-rftr-social-link {
            width: 38px;
            height: 38px;
          }

          .ses-rftr-bottom {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 12px;
          }

          .ses-rftr-legal {
            justify-content: center;
            gap: 14px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;