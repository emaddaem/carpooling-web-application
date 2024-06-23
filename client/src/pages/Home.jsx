import "../styles/Home.css";
import React from "react";
import { SearchBar } from "../components/SearchBar";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { Coins, IdentificationCard, Lightning } from "phosphor-react";
import { useCookies } from "react-cookie";

export const Home = () => {
  const navigate = useNavigate();
  const [cookies, _] = useCookies(["access_token"]);

  const goToSignupPage = () => {
    navigate("/signup");
  };

  return (
    <section className="home">
      <div className="hero">
        <img src={logo} alt="Logo du site web" />
        {!cookies.access_token ? (
          <>
            <div className="hero-subtitle">
              {/* Embarquez pour des anecdotes
          <br />
          passionnantes */}
              {/* Embarquez pour des anecdotes passionnantes */}
              {/* <h2>Moins de voitures, plus de sourires !</h2> */}
              <h2></h2>

              <p>
                Inscrivez-vous gratuitement dès aujourd'hui
                <br />
                et trouvez votre covoitureur
              </p>
            </div>
            <button className="hero-button" onClick={goToSignupPage}>
              Créer un compte
            </button>
          </>
        ) : (
          <>
            <div className="hero-subtitle">
              <h2></h2>
              <p>
                Economisez des centaines de dirhams par mois
                <br />
                et amusez-vous à rouler avec de nouveaux amis.{" "}
              </p>
            </div>
          </>
        )}
      </div>
      <div className="sections-container">
        <section className="about">
          {/* <h2>À propos</h2> */}
          <p className="about-text">
            Trouvez des covoitureurs pour vos trajets quotidiens, vos week-ends
            et vos vacances.
          </p>
        </section>

        <section className="serach-bar">
          <SearchBar submitFromHome={true} />
        </section>

        <section className="features">
          <ul className="features-list">
            <li className="feature-item">
              <div>
                <Coins size={32} color="#35394e" />
                <h3>Vos trajets préférés à petits prix</h3>
                <p className="feature-description">
                  Où que vous alliez, en bus ou en covoiturage, trouvez le
                  trajet idéal parmi notre large choix de destinations à petits
                  prix.
                </p>
              </div>
            </li>

            <li className="feature-item second-feature-item">
              <div>
                <IdentificationCard size={32} color="#35394e" />
                <h3>Voyagez en toute confiance</h3>
                <p className="feature-description">
                  Nous prenons le temps qu’il faut pour connaître nos membres et
                  nos compagnies de bus partenaires. Nous vérifions les avis,
                  les profils et les pièces d’identité. Vous savez donc avec qui
                  vous allez voyager pour réserver en toute confiance sur notre
                  plateforme sécurisée.
                </p>
              </div>
            </li>

            <li className="feature-item">
              <div>
                <Lightning size={32} color="#35394e" />
                <h3>Recherchez, cliquez et réservez !</h3>
                <p className="feature-description">
                  Réserver un trajet devient encore plus simple ! Facile
                  d'utilisation et dotée de technologies avancées, notre appli
                  vous permet de réserver un trajet à proximité en un rien de
                  temps.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section className="testimonials">
          <h2>Témoignages</h2>
          <ul className="testimonials-list">
            <li className="testimonial-item">
              <p className="testimonial-text">
                ”Depuis que j’ai commencé à utiliser PartageRoute il y a 4 ans
                et demi, je suis très satisfait. PartageRoute m’a permis de
                réaliser des économies importantes sur mes déplacements chaque
                weekend tout en profitant d’une ambiance conviviale.”
              </p>
              <cite className="testimonial-author">- Aniss B. - 41 ans</cite>
            </li>

            <li className="testimonial-item">
              <p className="testimonial-text">
                ”Grâce à l'application PartageRoute, j'ai eu une expérience
                unique, j'ai rencontré des personnes très aimables et j'ai eu
                même l'occasion d'avoir plus de connaissances, voire même des
                amitiés avec certains d'entre eux !”
              </p>
              <cite className="testimonial-author">- Zineb J. - 29 ans</cite>
            </li>
          </ul>
        </section>

        <section className="call-to-action">
          {/* <h2>Apprenez-en plus</h2>
          <p className="call-to-action-text">
            Paragraphe encourageant l'utilisateur à effectuer une action (par
            exemple, s'inscrire, télécharger, etc.).
          </p>
          <button className="call-to-action-button">
            Bouton d'action (par exemple, "Démarrer", "Essayer gratuitement",
            etc.)
          </button> */}
        </section>
      </div>
    </section>
  );
};
