import React, { useEffect, useState } from "react";
import styles from "../styles/Navbar1.module.css";

// USE ONLY ONE LOGO ⇒ CSPD.png
import logoColor from "../assets/images/CSPD.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (window.innerWidth >= 992 && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
  }, [mobileMenuOpen]);

  return (
    <>
      {mobileMenuOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}>


        <div className={styles.container}>
          
          {/* LOGO ONLY - NO TEXT */}
          <a href="#" className={styles.logo}>
            <img
              src={logoColor}
              alt="MAJU CSPD Logo"
              className={styles.logoImg}
            />
          </a>

          {/* Desktop Menu */}
          <div className={styles.desktopMenu}>
            <ul className={styles.menuList}>
              <li><a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>Home</a></li>

              <li className={styles.menuItem}>
                <div className={styles.dropdown}>
                  <a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>
                    Programs
                  </a>
                  <div className={styles.dropdownContent}>
                    <a href="#" className={styles.dropdownItem}>BS Programs</a>
                    <a href="#" className={styles.dropdownItem}>MS Programs</a>
                    <a href="#" className={styles.dropdownItem}>PhD Programs</a>
                  </div>
                </div>
              </li>

              <li><a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>About Us</a></li>
              <li><a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>Calendar</a></li>
              <li><a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>Enrollment</a></li>
              <li><a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>News & Events</a></li>
              <li><a href="#" className={`${styles.menuLink} ${scrolled ? styles.textDark : styles.textWhite}`}>Contact</a></li>
            </ul>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`${styles.menuToggle} ${mobileMenuOpen ? styles.active : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span><span></span><span></span>
          </button>

          {/* Mobile Menu */}
          <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ""}`}>
            <div className={styles.mobileMenuHeader}>
              <img src={logoColor} alt="Logo" className={styles.logoImg} />
              <button className={styles.closeButton} onClick={() => setMobileMenuOpen(false)}>
                &times;
              </button>
            </div>

            <ul className={styles.mobileMenuList}>
              <li><a href="#" className={styles.mobileMenuLink}>Home</a></li>

              <li className={styles.mobileMenuItem}>
                <button 
                  className={styles.mobileMenuLink}
                  onClick={(e) => e.currentTarget.nextElementSibling.classList.toggle(styles.show)}
                >
                  Programs <span className={styles.dropdownArrow}>›</span>
                </button>
                <div className={styles.mobileDropdown}>
                  <a href="#" className={styles.mobileDropdownItem}>BS Programs</a>
                  <a href="#" className={styles.mobileDropdownItem}>MS Programs</a>
                  <a href="#" className={styles.mobileDropdownItem}>PhD Programs</a>
                </div>
              </li>

              <li><a href="#" className={styles.mobileMenuLink}>About Us</a></li>
              <li><a href="#" className={styles.mobileMenuLink}>Calendar</a></li>
              <li><a href="#" className={styles.mobileMenuLink}>Enrollment</a></li>
              <li><a href="#" className={styles.mobileMenuLink}>News & Events</a></li>
              <li><a href="#" className={styles.mobileMenuLink}>Contact</a></li>
            </ul>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
