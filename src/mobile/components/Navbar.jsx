import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { animateScroll as scroll } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";

const LOGO_URL =
  "https://res.cloudinary.com/dqmkivr5i/image/upload/v1788717869/logoshreepati_fcfony.png";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "blogs", label: "Blogs" },
  { id: "partners", label: "Partners" },
  { id: "knowledge-videos", label: "Knowledge" },
  { id: "contact", label: "Contact" },
];

const scrollToSectionById = (id) => {
  const targetEl = document.getElementById(id);
  if (!targetEl) return;

  const topPos = targetEl.getBoundingClientRect().top + window.pageYOffset - 76;
  scroll.scrollTo(Math.max(0, topPos), {
    duration: 500,
    smooth: true,
  });
};

const Navbar = ({ openLogin }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const closeMenuAndScroll = (id) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }

    scrollToSectionById(id);
  };

  return (
    <nav
      aria-label="Mobile Navigation"
      className={`ses-mnav-root ${scrolled ? "is-scrolled" : ""} ${
        menuOpen ? "is-menu-open" : ""
      }`}
    >
      <div className="ses-mnav-glow" aria-hidden="true" />

      {/* Top Bar */}
      <div className="ses-mnav-header">
        <button
          type="button"
          onClick={() => closeMenuAndScroll("home")}
          className="ses-mnav-brand"
          aria-label="Shreepati Educational Services Home"
        >
          <span className="ses-mnav-logo-stage">
            <span className="ses-mnav-logo-offset" aria-hidden="true" />
            <span className="ses-mnav-logo-frame">
              {!logoError ? (
                <img
                  src={LOGO_URL}
                  alt="Shreepati Educational Services Logo"
                  className="ses-mnav-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="ses-mnav-logo-alt">SES</span>
              )}
            </span>
            <span className="ses-mnav-logo-tag">SES</span>
          </span>
          <span className="ses-mnav-brand-text">Shreepati Edu</span>
        </button>

        <button
          type="button"
          className="ses-mnav-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Collapsible Warm Editorial Drawer */}
      <div className={`ses-mnav-drawer ${menuOpen ? "open" : ""}`}>
        <div className="ses-mnav-drawer-inner">
          <div className="ses-mnav-links">
            {sections.map((sec, index) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => closeMenuAndScroll(sec.id)}
                className="ses-mnav-link"
                style={{ transitionDelay: `${menuOpen ? index * 28 : 0}ms` }}
              >
                <span>{sec.label}</span>
                <span className="ses-mnav-link-dot" aria-hidden="true" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              if (typeof openLogin === "function") {
                openLogin();
              }
            }}
            className="ses-mnav-login-btn"
          >
            <span>Login</span>
            <span className="ses-mnav-login-dot" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style>{`
        .ses-mnav-root {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          font-family: 'Poppins', sans-serif;
          background: rgba(253, 246, 240, 0.9);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1.5px solid rgba(255, 102, 0, 0.22);
          box-shadow: 0 8px 24px rgba(65, 26, 5, 0.06);
          transition:
            background 0.25s ease,
            box-shadow 0.25s ease,
            border-color 0.25s ease;
        }

        .ses-mnav-root.is-scrolled,
        .ses-mnav-root.is-menu-open {
          background: rgba(253, 246, 240, 0.97);
          border-bottom-color: rgba(255, 102, 0, 0.36);
          box-shadow: 0 12px 30px rgba(65, 26, 5, 0.1);
        }

        .ses-mnav-glow {
          position: absolute;
          top: -28px;
          right: -30px;
          width: 190px;
          height: 85px;
          border-radius: 50%;
          background: rgba(255, 102, 0, 0.15);
          filter: blur(36px);
          pointer-events: none;
          z-index: 0;
        }

        .ses-mnav-header {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 18px;
          min-height: 62px;
          box-sizing: border-box;
        }

        .ses-mnav-brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
        }

        .ses-mnav-logo-stage {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 46px;
          flex-shrink: 0;
        }

        .ses-mnav-logo-offset {
          position: absolute;
          top: 2px;
          left: 7px;
          width: 48px;
          height: 48px;
          border-radius: 16px 9px 17px 12px;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          transform: rotate(-7deg);
          opacity: 0.92;
        }

        .ses-mnav-logo-frame {
          position: relative;
          z-index: 2;
          top: 3px;
          width: 48px;
          height: 48px;
          border-radius: 15px 9px 16px 11px;
          background: linear-gradient(155deg, #ffffff 0%, #fff2e6 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.45);
          box-shadow: 0 8px 18px rgba(65, 26, 5, 0.14);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transform: rotate(3deg);
        }

        .ses-mnav-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 4px;
          box-sizing: border-box;
        }

        .ses-mnav-logo-alt {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 800;
          color: #D32F2F;
        }

        .ses-mnav-logo-tag {
          position: absolute;
          z-index: 3;
          bottom: -6px;
          right: -2px;
          padding: 1px 6px;
          border-radius: 999px;
          background: #1f1b18;
          color: #fff3e8;
          border: 1.5px solid #fdf6f0;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.5rem;
          font-weight: 700;
          letter-spacing: 0.9px;
        }

        .ses-mnav-brand-text {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.98rem;
          font-weight: 700;
          letter-spacing: 0.4px;
          background: linear-gradient(90deg, #FF6600, #D32F2F);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ses-mnav-toggle {
          width: 42px;
          height: 42px;
          border-radius: 13px;
          background: linear-gradient(155deg, #ffffff 0%, #fff0e2 100%);
          border: 1.5px solid rgba(255, 102, 0, 0.32);
          color: #D32F2F;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 5px 14px rgba(65, 26, 5, 0.08);
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }

        .ses-mnav-toggle:active {
          transform: scale(0.95);
        }

        .ses-mnav-drawer {
          position: relative;
          z-index: 2;
          max-height: 0;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(253, 246, 240, 0.98) 0%, rgba(255, 241, 227, 0.98) 100%);
          border-top: 1px solid rgba(255, 102, 0, 0.16);
          transition: max-height 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ses-mnav-drawer.open {
          max-height: 560px;
          box-shadow: 0 18px 34px rgba(65, 26, 5, 0.14);
        }

        .ses-mnav-drawer-inner {
          padding: 14px 18px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ses-mnav-links {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ses-mnav-link {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 16px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(255, 102, 0, 0.16);
          color: #2b2420;
          font-family: 'Poppins', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          text-align: left;
          transition:
            background 0.22s ease,
            color 0.22s ease,
            transform 0.22s ease,
            border-color 0.22s ease;
        }

        .ses-mnav-link:hover,
        .ses-mnav-link:active {
          background: #ffffff;
          border-color: rgba(255, 102, 0, 0.42);
          color: #FF6600;
          transform: translateX(3px);
        }

        .ses-mnav-link-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF6600, #D32F2F);
          opacity: 0.75;
        }

        .ses-mnav-login-btn {
          margin-top: 4px;
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: linear-gradient(135deg, #FF6600 0%, #E64A19 55%, #D32F2F 100%);
          color: #ffffff;
          font-family: 'Poppins', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.3px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 999px;
          padding: 12px 24px;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(211, 47, 47, 0.26);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .ses-mnav-login-btn:hover,
        .ses-mnav-login-btn:active {
          transform: translateY(-1px);
          box-shadow: 0 12px 24px rgba(255, 102, 0, 0.34);
        }

        .ses-mnav-login-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #fff3e8;
        }

        @media (min-width: 769px) {
          .ses-mnav-root {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;