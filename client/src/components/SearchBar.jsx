import "../styles/SearchBar.css";
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SearchFilterContext } from "../context/SearchFilterContext";

export const SearchBar = () => {
  const {
    filters,
    handleDepartureChange,
    handleDestinationChange,
    handleDateChange,
    handlePassengersChange,
  } = useContext(SearchFilterContext);

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/search-trip");
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar-inputs">
        <input
          type="text"
          placeholder="Départ"
          value={filters.departure}
          onChange={(event) => handleDepartureChange(event.target.value)}
        />

        <input
          type="text"
          placeholder="Destination"
          value={filters.destination}
          onChange={(event) => handleDestinationChange(event.target.value)}
        />

        <input
          type="date"
          placeholder="Date du trajet"
          value={filters.date}
          onChange={(event) => handleDateChange(event.target.value)}
        />

        <input
          type="number"
          placeholder="Nombre de passagers"
          value={filters.passengers}
          onChange={(event) => {
            const newValue = Math.min(
              Math.max(parseInt(event.target.value), 1),
              6
            );
            handlePassengersChange(newValue);
          }}
        />
      </div>

      <button type="submit" className="search-bar-button">
        Rechercher
      </button>
    </form>
  );
};
