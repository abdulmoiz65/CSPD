import React from "react";
import "../styles/Footer.css";

const footerLinks1 = [
  { text: "MAJU Business School", href: "#" },
  { text: "School of Computing", href: "#" },
  { text: "ORIC", href: "#" },
  { text: "IT Services", href: "#" },
  { text: "Library", href: "#" },
  { text: "Career Development Center", href: "#" },
];

const footerLinks2 = [
  { text: "MAJU University", href: "#" },
  { text: "Law School", href: "#" },
  { text: "School of Engineering", href: "#" },
  { text: "School of Social Sciences", href: "#" },
  { text: "FYP Portal", href: "#" },
  { text: "Academy", href: "#" },
];

const socialLinks = [
  { href: "#", icon: "fab fa-facebook-f", label: "Facebook" },
  { href: "#", icon: "fab fa-linkedin-in", label: "LinkedIn" },
];

const navLinks = [
  { text: "Legal Notice", href: "/legal-notice" },
  { text: "Privacy Policy", href: "/privacy-policy" },
];

const Footer = () => {
  return (
    <footer className="majuFooter">
      <div className="container">
        <div className="mb-4">
          <span className="text-uppercase heading">
            MAJU - Inspiring Future Generations
          </span>
        </div>

        {/* Two Columns */}
        <div className="row footerLinks">
          <div className="col-md-6">
            <ul>
              {footerLinks1.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.text}
                    <i className="fas fa-arrow-up-right-from-square externalIcon"></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6">
            <ul>
              {footerLinks2.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.text}
                    <i className="fas fa-arrow-up-right-from-square externalIcon"></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="row mt-4">
          <div className="col text-center">
            <h5 className="fw-semibold mb-3">Follow Us</h5>
            <div className="socialIcons">
              {socialLinks.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  aria-label={`MAJU on ${item.label}`}
                  title={item.label}
                  rel="noopener"
                  target="_blank"
                  className="socialLink"
                >
                  <i className={item.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Nav */}
        <div className="row footerBottom mt-4">
          <div className="col-12 d-flex flex-wrap justify-content-center mb-2">
            {navLinks.map((item, idx) => (
              <React.Fragment key={idx}>
                <a href={item.href} className="text-white text-decoration-none mx-2">
                  {item.text}
                </a>
                {idx !== navLinks.length - 1 && <span className="text-white">|</span>}
              </React.Fragment>
            ))}
          </div>
          <div className="col-12 footerCopy d-flex justify-content-between align-items-center flex-wrap">
            <span className="mb-3">&copy; MAJU University 2025</span>
            <div className="footerLogo">
              <img src="/assets/logo/logowhite.png" alt="MAJU Logo" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
