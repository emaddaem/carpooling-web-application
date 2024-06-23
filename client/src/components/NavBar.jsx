import "../styles/NavBar.css";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import logo from "../assets/images/logo.png";
import {
  HardDrives,
  ListBullets,
  MagnifyingGlass,
  NotePencil,
  SignIn,
  SignOut,
  User,
} from "phosphor-react";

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
            <MagnifyingGlass size={22} color="#3f53f2" />
            &nbsp;Rechercher
          </Link>
        </li>

        {!cookies.access_token ? (
          <>
            <li className="nav-item">
              <Link to="/login" className="nav-link">
                <SignIn size={22} color="#3f53f2" />
                &nbsp;Se connecter
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/signup" className="nav-link">
                S'inscrire
              </Link>
            </li>
          </>
        ) : (
          <>
            <li className="nav-item">
              <Link to="/create-trip" className="nav-link">
                <NotePencil size={22} color="#3f53f2" />
                &nbsp;Créer un trajet
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/my-bookings" className="nav-link">
                <ListBullets size={22} color="#3f53f2" />
                &nbsp;Mes réservations
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/my-trips" className="nav-link">
                <HardDrives size={22} color="#3f53f2" />
                &nbsp;Mes trajets
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/mon-compte" className="nav-link">
                <User size={22} color="#3f53f2" />
                &nbsp;Mon Compte
              </Link>
            </li>

            <li className="nav-item">
              <span
                onClick={logout}
                className="nav-link"
                style={{ cursor: "pointer" }}
              >
                {/* Se déconnecter */}
                <SignOut size={28} color="#3f53f2" />
              </span>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};
