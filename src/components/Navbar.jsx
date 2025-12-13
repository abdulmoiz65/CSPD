import React, { useEffect } from "react";
import "../styles/Navbar.css";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  useEffect(() => {
    const dropdowns = document.querySelectorAll(".custom-dropdown");

    const enableHover = () => {
      dropdowns.forEach((dd) => {
        dd.addEventListener("mouseenter", showMenu);
        dd.addEventListener("mouseleave", hideMenu);
      });
    };

    const disableHover = () => {
      dropdowns.forEach((dd) => {
        dd.removeEventListener("mouseenter", showMenu);
        dd.removeEventListener("mouseleave", hideMenu);
      });
    };

    const showMenu = (e) => {
      const menu = e.currentTarget.querySelector(".custom-dropdown-menu");
      menu.classList.add("show-menu");
    };

    const hideMenu = (e) => {
      const menu = e.currentTarget.querySelector(".custom-dropdown-menu");
      menu.classList.remove("show-menu");
    };

    if (window.innerWidth >= 992) {
      enableHover();
    } else {
      disableHover();
    }
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="">
            <img src={logo} width="60" alt="Logo" />
          </a>
            <div className="Logo_Text" >MAJU CSPD</div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item custom-dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    const menu = e.currentTarget.nextElementSibling;
                    menu.classList.toggle("show-menu");
                  }}
                >
                  Programs
                </a>

                <ul className="custom-dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      BS Programs
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      MS Programs
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      PhD Programs
                    </a>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  About Us
                </a>
              </li>

                   <li className="nav-item">
                <a className="nav-link" href="#">
                  Calender
                </a>
              </li>

               <li className="nav-item">
                <a className="nav-link" href="#">
                    Enrollment
                </a>
              </li>

               <li className="nav-item">
                <a className="nav-link" href="#">
                  News & Events
                </a>
              </li>
          
               <li className="nav-item">
                <a className="nav-link" href="#">
                Contact
                </a>
              </li>

            </ul>
          </div>

          <div
            className="offcanvas offcanvas-end d-lg-none"
            tabIndex="-1"
            id="offcanvasNavbar"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title fw-bold">Menu</h5>
              <button
                className="btn-close"
                data-bs-dismiss="offcanvas"
              ></button>
            </div>

            <div className="offcanvas-body">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Home
                  </a>
                </li>

                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Programs
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <a className="dropdown-item" href="#">
                        BS Programs
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        MS Programs
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        PhD Programs
                      </a>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    About
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
