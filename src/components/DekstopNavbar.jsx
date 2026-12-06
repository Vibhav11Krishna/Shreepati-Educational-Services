import React, { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";

const LOGO_URL =
  "https://res.cloudinary.com/dqmkivr5i/image/upload/v1788717869/logoshreepati_fcfony.png";

const sections = [
  { key: "home", target: "home", label: "Home" },
  { key: "about", target: "about", label: "About Us" },
  { key: "services", target: "services", label: "Services" },
  { key: "projects", target: "projects", label: "Projects" },
  { key: "blogs", target: "blogs", label: "Blogs" },
  { key: "partners", target: "partners", label: "Partners" },
  { key: "knowledge", target: "knowledge-videos", label: "Knowledge" },
  { key: "contact", target: "contact", label: "Contact" },
];

function DekstopNavbar({ openLogin }) {
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`ses-dnav-root ${scrolled ? "is-scrolled" : ""}`}>
      <div className="ses-dnav-glow ses-dnav-glow-a" aria-hidden="true" />
      <div className="ses-dnav-glow ses-dnav-glow-b" aria-hidden="true" />

      <nav className="ses-dnav-shell" aria-label="Primary Navigation">
        {/* Out-of-the-Box Logo Assembly */}
        <ScrollLink
          to="home"
          smooth={true}
          duration={500}
          className="ses-dnav-logo-stage"
          aria-label="Shreepati Educational Services Home"
        >
          <span className="ses-dnav-logo-offset" aria-hidden="true" />
          <span className="ses-dnav-logo-frame">
            {!logoError ? (
              <img
                src={LOGO_URL}
                alt="Shreepati Educational Services Logo"
                className="ses-dnav-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="ses-dnav-logo-fallback">SES</span>
            )}
          </span>
          <span className="ses-dnav-logo-pill">SES</span>
        </ScrollLink>

        {/* Center Navigation Track */}
        <div className="ses-dnav-track">
          {sections.map((sec) => (
            <ScrollLink
              key={sec.key}
              to={sec.target}
              smooth={true}
              duration={500}
              spy={true}
              offset={-88}
              activeClass="active"
              className="ses-dnav-item"
            >
              <span className="ses-dnav-item-label">{sec.label}</span>
            </ScrollLink>
          ))}
        </div>

        {/* Right Login Button */}
        <div className="ses-dnav-cta-wrap">
          <button
            type="button"
            onClick={openLogin}
            className="ses-dnav-login"
          >
            <span>Login</span>
            <span className="ses-dnav-login-dot" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <style>{`
        .ses-dnav-root {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 14px 26px;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
          background: rgba(253, 246, 240, 0.84);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1.5px solid rgba(255, 102, 0, 0.22);
          box-shadow: 0 8px 24px rgba(65, 26, 5, 0.06);
          transition:
            padding 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            background 0.28s ease,
            box-shadow 0.28s ease,
            border-color 0.28s ease;
        }

        .ses-dnav-root.is-scrolled {
          padding: 10px 26px;
          background: rgba(253, 246, 240, 0.96);
          border-bottom-color: rgba(255, 102, 0, 0.36);
          box-shadow: 0 12px 30px rgba(65, 26, 5, 0.1);
        }

        .ses-dnav-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(42px);
          pointer-events: none;
          z-index: 0;
        }

        .ses-dnav-glow-a {
          width: 220px;
          height: 85px;
          top: -28px;
          left: 4%;
          background: rgba(255, 102, 0, 0.16);
        }

        .ses-dnav-glow-b {
          width: 200px;
          height: 80px;
          top: -26px;
          right: 12%;
          background: rgba(211, 47, 47, 0.11);
        }

        .ses-dnav-shell {
          position: relative;
          z-index: 1;
          max-width: 1380px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        /* Out-of-the-box logo lockup */
        .ses-dnav-logo-stage {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 54px;
          flex-shrink: 0;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-dnav-logo-stage:hover {
          transform: translateY(-2px) scale(1.04);
        }

        .ses-dnav-logo-offset {
          position: absolute;
          inset: 3px 4px 1px 8px;
          border-radius: 17px 9px 18px 12px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          transform: rotate(-6deg);
          opacity: 0.9;
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-dnav-logo-stage:hover .ses-dnav-logo-offset {
          transform: rotate(-10deg) translate(-1px, 1px);
        }

        .ses-dnav-logo-frame {
          position: relative;
          z-index: 2;
          width: 52px;
          height: 52px;
          border-radius: 16px 10px 16px 12px;
          background: linear-gradient(155deg, #ffffff 0%, #fff4ea 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.42);
          box-shadow: 0 10px 22px rgba(65, 26, 5, 0.14);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transform: rotate(3deg);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease;
        }

        .ses-dnav-logo-stage:hover .ses-dnav-logo-frame {
          transform: rotate(0deg);
          box-shadow: 0 14px 26px rgba(211, 47, 47, 0.24);
        }

        .ses-dnav-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 5px;
          box-sizing: border-box;
        }

        .ses-dnav-logo-fallback {
          font-family: 'Orbitron', sans-serif;
          font-weight: 800;
          font-size: 0.92rem;
          color: #D32F2F;
          letter-spacing: 0.5px;
        }

        .ses-dnav-logo-pill {
          position: absolute;
          z-index: 3;
          bottom: -5px;
          right: -4px;
          padding: 1px 7px;
          border-radius: 999px;
          background: linear-gradient(90deg, #1f1b18, #3d2418);
          color: #fff3e8;
          border: 1.5px solid #fdf6f0;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 1px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
        }

        /* Center Navigation Track */
        .ses-dnav-track {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 4px;
          background: linear-gradient(155deg, rgba(255, 250, 245, 0.92) 0%, rgba(255, 234, 214, 0.88) 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.28);
          border-radius: 999px;
          padding: 5px 10px;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 8px 20px rgba(65, 26, 5, 0.05);
        }

        .ses-dnav-item {
          position: relative;
          color: #2b2420;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          padding: 8px 14px;
          border-radius: 999px;
          cursor: pointer;
          white-space: nowrap;
          transition:
            color 0.22s ease,
            background 0.22s ease,
            transform 0.22s ease,
            box-shadow 0.22s ease;
        }

        .ses-dnav-item:hover {
          color: #FF6600;
          background: rgba(255, 255, 255, 0.78);
          transform: translateY(-1px);
        }

        .ses-dnav-item.active {
          color: #ffffff;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          box-shadow: 0 6px 14px rgba(211, 47, 47, 0.24);
        }

        .ses-dnav-item-label {
          position: relative;
          z-index: 1;
        }

        /* Right Login Button */
        .ses-dnav-cta-wrap {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .ses-dnav-login {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #FF6600 0%, #E64A19 55%, #D32F2F 100%);
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #ffffff;
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.3px;
          padding: 10px 22px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.25);
          transition:
            transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.24s ease,
            filter 0.24s ease;
        }

        .ses-dnav-login:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 12px 24px rgba(255, 102, 0, 0.34);
        }

        .ses-dnav-login:active {
          transform: translateY(0);
        }

        .ses-dnav-login-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #fff3e8;
          box-shadow: 0 0 8px rgba(255, 243, 232, 0.9);
        }

        @media (max-width: 1180px) {
          .ses-dnav-track {
            gap: 2px;
            padding: 4px 8px;
          }

          .ses-dnav-item {
            font-size: 0.84rem;
            padding: 7px 10px;
          }

          .ses-dnav-login {
            padding: 9px 18px;
            font-size: 0.86rem;
          }
        }

        @media (max-width: 960px) {
          .ses-dnav-logo-stage {
            width: 56px;
            height: 48px;
          }

          .ses-dnav-logo-frame {
            width: 46px;
            height: 46px;
          }

          .ses-dnav-item {
            font-size: 0.78rem;
            padding: 6px 8px;
          }
        }
      `}</style>
    </header>
  );
}

export default DekstopNavbar;