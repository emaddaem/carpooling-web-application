import "../styles/NavBar.css";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import logo from "../assets/images/logo.png";

export const NavBar = () => {
  const [cookies, setCookies] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const logout = () => {
    setCookies("access_token", "");
    window.localStorage.clear();

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="left-links">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="Logo du site web" />
        </Link>
      </div>

      <ul className="right-links">
        <li className="nav-item">
          <Link to="/search-trip" className="nav-link">
            Rechercher
          </Link>
        </li>

        {!cookies.access_token ? (
          <div>
            <li className="nav-item">
              <Link to="/login" className="nav-link">
                Se connecter
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/signup" className="nav-link">
                S'inscrire
              </Link>
            </li>
          </div>
        ) : (
          <div>
            <li className="nav-item">
              <Link to="/mon-compte" className="nav-link">
                Mon Compte
              </Link>
            </li>

            <li className="nav-item">
              <span
                onClick={logout}
                className="nav-link"
                style={{ cursor: "pointer" }}
              >
                Se déconnecter
              </span>
            </li>
          </div>
        )}
      </ul>
    </nav>
  );
};
