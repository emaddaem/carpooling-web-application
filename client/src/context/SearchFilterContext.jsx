import React, { createContext, useState } from "react";
import dayjs from "dayjs";

// Créer un contexte pour les filtres
export const SearchFilterContext = createContext(null);

const getDefaultSearchFilter = () => {
  let searchFilter = {
    departure: "",
    destination: "",
    date: dayjs(new Date()), // Default date to today
    passengers: 1, // Default number of passengers to 1
  };

  return searchFilter;
};

export const SearchFilterContextProvider = (props) => {
  const [filters, setFilters] = useState(getDefaultSearchFilter());

  const handleAllFields = (newFilters) => {
    setFilters({
      departure: newFilters.departure,
      destination: newFilters.destination,
      date: newFilters.date,
      passengers: newFilters.passengers,
    });
  };

  // const handleDepartureChange = (departure) => {
  //   setFilters((prev) => ({ ...prev, departure: departure }));
  // };

  // const handleDestinationChange = (destination) => {
  //   setFilters((prev) => ({ ...prev, destination: destination }));
  // };

  // const handleDateChange = (date) => {
  //   setFilters({ ...filters, date: date });
  // };

  // const handlePassengersChange = (passengers) => {
  //   setFilters({ ...filters, passengers: passengers });
  // };

  const contextValue = {
    filters,
    setFilters,
    // handleDepartureChange,
    // handleDestinationChange,
    // handleDateChange,
    // handlePassengersChange,
    handleAllFields,
  };

  return (
    <SearchFilterContext.Provider value={contextValue}>
      {props.children}
    </SearchFilterContext.Provider>
  );
};
