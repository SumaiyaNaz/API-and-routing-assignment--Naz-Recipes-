import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const Navbar = (props) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg navbar-dark bg-dark sticky-top ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <div className="container">
          <Link className="navbar-brand fw-bolder fs-3" to="/">
            Naz Recipes
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav fw-bold gap-lg-4 gap-2 text-center">
              <li className="nav-item">
                <Link
                  className="nav-link text-white text-decoration-underline link-offset-3"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white text-decoration-underline link-offset-3"
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white text-decoration-underline link-offset-3"
                  to="/recipes"
                >
                  Recipes
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white text-decoration-underline link-offset-3"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div
        className="container-fluid  p-3"
        style={{ backgroundColor: "linear-gradient(180deg, #f5f5f5, #ffffff)" }}
      >
        <div className="container text-center">{props.children}</div>
      </div>

      <Footer />
    </>
  );
};

export default Navbar;
