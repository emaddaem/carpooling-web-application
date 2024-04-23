import React, { createContext, useState } from "react";

// Créer un contexte pour les filtres
export const SearchFilterContext = createContext(null);

const getDefaultSearchFilter = () => {
  let searchFilter = {
    departure: "",
    destination: "",
    date: new Date().toISOString().slice(0, 10), // Default date to today
    passengers: 1, // Default number of passengers to 1
  };

  return searchFilter;
};

export const SearchFilterContextProvider = (props) => {
  const [filters, setFilters] = useState(getDefaultSearchFilter());

  const handleDepartureChange = (departure) => {
    setFilters((prev) => ({ ...prev, departure: departure }));
  };

  const handleDestinationChange = (destination) => {
    setFilters((prev) => ({ ...prev, destination: destination }));
  };

  const handleDateChange = (date) => {
    setFilters({ ...filters, date: date });
  };

  const handlePassengersChange = (passengers) => {
    setFilters({ ...filters, passengers: passengers });
  };

  const contextValue = {
    filters,
    setFilters,
    handleDepartureChange,
    handleDestinationChange,
    handleDateChange,
    handlePassengersChange,
  };

  return (
    <SearchFilterContext.Provider value={contextValue}>
      {props.children}
    </SearchFilterContext.Provider>
  );
};
