import "../styles/Home.css";
import React from "react";
import { SearchBar } from "../components/SearchBar";

export const Home = () => {
  return (
    <section className="home">
      <div className="hero">
        <h1 className="hero-title">Titre de votre site web</h1>
        <p className="hero-subtitle">
          Sous-titre accrocheur décrivant votre site web
        </p>
        <button className="hero-button">
          Bouton d'action (par exemple, "En savoir plus", "S'inscrire", etc.)
        </button>
      </div>

      <section className="about">
        <h2>À propos</h2>
        <p className="about-text">
          Paragraphe décrivant votre site web, ses fonctionnalités et ses
          avantages.
        </p>
      </section>

      <section className="serach-bar">
        <SearchBar />
      </section>

      <section className="features">
        <h2>Fonctionnalités</h2>
        <ul className="features-list">
          <li className="feature-item">
            <i className="feature-icon"></i>
            <h3>Titre de la fonctionnalité</h3>
            <p className="feature-description">
              Brève description de la fonctionnalité.
            </p>
          </li>
          <li className="feature-item">
            <i className="feature-icon"></i>
            <h3>Titre de la fonctionnalité</h3>
            <p className="feature-description">
              Brève description de la fonctionnalité.
            </p>
          </li>
          <li className="feature-item">
            <i className="feature-icon"></i>
            <h3>Titre de la fonctionnalité</h3>
            <p className="feature-description">
              Brève description de la fonctionnalité.
            </p>
          </li>
        </ul>
      </section>

      <section className="testimonials">
        <h2>Témoignages</h2>
        <ul className="testimonials-list">
          <li className="testimonial-item">
            <p className="testimonial-text">
              "Citation d'un client satisfait."
            </p>
            <cite className="testimonial-author">- Nom du client</cite>
          </li>
          <li className="testimonial-item">
            <p className="testimonial-text">
              "Citation d'un autre client satisfait."
            </p>
            <cite className="testimonial-author">- Nom du client</cite>
          </li>
        </ul>
      </section>

      <section className="call-to-action">
        <h2>Apprenez-en plus</h2>
        <p className="call-to-action-text">
          Paragraphe encourageant l'utilisateur à effectuer une action (par
          exemple, s'inscrire, télécharger, etc.).
        </p>
        <button className="call-to-action-button">
          Bouton d'action (par exemple, "Démarrer", "Essayer gratuitement",
          etc.)
        </button>
      </section>
    </section>
  );
};
