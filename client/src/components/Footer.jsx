import "../styles/Footer.css";
import React from "react";
import "../styles/NavBar.css";
import { Link } from "react-router-dom";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {year} Nom du site web</p>
        <ul className="footer-links">
          <li className="footer-item">
            <Link to="/a-propos" className="link">
              À propos
            </Link>
          </li>
          <li className="footer-item">
            <Link to="/contact" className="link">
              Contact
            </Link>
          </li>
          <li className="footer-item">
            <Link to="/mentions-legales" className="link">
              Mentions légales
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};
