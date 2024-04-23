import "../styles/SearchTrip.css";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { SearchFilterContext } from "../context/SearchFilterContext";
import { SearchBar } from "../components/SearchBar";
import { Trip } from "../components/Trip";

export const SearchTrip = () => {
  const { filters } = useContext(SearchFilterContext); // Accédez au contexte

  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get("http://localhost:9000/trip/get");

        setTrips(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTrips();
  }, []);

  const filteredTrips = trips.filter((trip) => {
    // Implement filtering logic based on filters and trip data
    return (
      // Check if trip matches departure, destination, date filters
      (trip.CityDepart === filters.departure || !filters.departure) && // Match departure or no filter applied
      (trip.CityArrive === filters.destination || !filters.destination) &&
      (trip.DepartDate === filters.date || !filters.date) &&
      (trip.NomberOfPlace === Number(filters.passengers) ||
        !Number(filters.passengers))
    );
  });

  const totalTrips = filteredTrips.length;

  const today = new Date().toISOString().slice(0, 10);

  const tomorrowDate = new Date(Date.now() + 24 * 60 * 60 * 1000); // Get tomorrow's date object
  const tomorrow = tomorrowDate.toISOString().slice(0, 10); // Get tomorrow's date string

  return (
    <section className="home">
      <div className="hero">
        <h1 className="hero-title">Trouvez des trajets</h1>

        <p className="hero-subtitle">
          Sous-titre accrocheur décrivant votre site web
        </p>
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

      <section className="trips">
        <h2>Liste des trajets</h2>

        <div class="filters">
          <h3>
            {filters.date === today
              ? "Aujourd'hui"
              : filters.date === tomorrow
              ? "Demain"
              : "Le " + filters.date}
          </h3>

          <h3>Nombre de résultats : {totalTrips}</h3>
        </div>

        <div className="trip-list">
          {totalTrips > 0 ? (
            <ul class="trip-list__container">
              {filteredTrips.map((trip) => (
                <Trip data={trip} />
              ))}
            </ul>
          ) : (
            <p class="no-trips-found">Aucun trajet trouvé !</p>
          )}
        </div>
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
