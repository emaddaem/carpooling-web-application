import "../styles/SearchBar.css";
import React, { useContext, useState } from "react";
import { SearchFilterContext } from "../context/SearchFilterContext";
import { useNavigate } from "react-router-dom";

// Material UI elements
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import RemoveCircleOutlinedIcon from "@mui/icons-material/RemoveCircleOutlined";
import { IconButton } from "@mui/material";

// Phosphor-react icons
import { ArrowsLeftRight, User } from "phosphor-react";
import dayjs from "dayjs";

export const SearchBar = (props) => {
  const citites = [
    "Marrakech",
    "Fès",
    "Chefchaouen",
    "Casablanca",
    "Agadir",
    "Meknès",
    "Essaouira",
    "Tanger",
    "Ouarzazate",
    "Rabat",
  ];

  const { filters, handleAllFields } = useContext(SearchFilterContext);

  const [newFilters, setNewFilters] = useState(filters);

  const navigate = useNavigate();

  // Apply the filters selected
  const handleSubmit = (event) => {
    event.preventDefault();

    handleAllFields(newFilters);

    props.submitFromHome && navigate("/search-trip");
  };

  // Adjust the number of passengers desired
  const increasePassengers = () => {
    newFilters.passengers < 6 &&
      setNewFilters((prev) => ({
        ...prev,
        passengers: newFilters.passengers + 1,
      }));
  };
  const decreasePassengers = () => {
    newFilters.passengers > 1 &&
      setNewFilters((prev) => ({
        ...prev,
        passengers: newFilters.passengers - 1,
      }));
  };

  const swapCitites = () => {
    const departureCity = newFilters.departure;

    setNewFilters((prev) => ({
      ...prev,
      departure: newFilters.destination,
      destination: departureCity,
    }));
  };

  return (
    <div className="search-bar">
      <form className="search-bar-inputs" onSubmit={handleSubmit}>
        {/* Departure city selection */}
        <FormControl sx={{ m: 1, minWidth: 160 }}>
          <InputLabel id="demo-simple-select-helper-label">Départ</InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            value={newFilters.departure}
            label="Départ"
            onChange={(event) =>
              setNewFilters((prev) => ({
                ...prev,
                departure: event.target.value,
              }))
            }
          >
            <MenuItem value="">
              <em>Acune</em>
            </MenuItem>

            {citites.map((city) => (
              <MenuItem value={city}>{city}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Swap the cities selected */}
        {(newFilters.departure || newFilters.destination) && (
          <button
            className="ArrowsLeftRight-button"
            type="button"
            onClick={swapCitites}
          >
            <ArrowsLeftRight className="ArrowsLeftRight-icon" size={30} />
          </button>
        )}

        {/* Arrival city selection */}
        <FormControl sx={{ m: 1, minWidth: 160 }}>
          <InputLabel id="demo-simple-select-helper-label">
            Destination
          </InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            value={newFilters.destination}
            label="Destination"
            onChange={(event) =>
              setNewFilters((prev) => ({
                ...prev,
                destination: event.target.value,
              }))
            }
          >
            <MenuItem value="">
              <em>Acune</em>
            </MenuItem>

            {citites.map((city) => (
              <MenuItem value={city}>{city}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Date */}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer
            sx={{ mr: 1, ml: 1 }}
            components={["DatePicker", "DatePicker"]}
          >
            <DatePicker
              // label="Date"
              value={newFilters.date}
              onChange={(selectedDate) => {
                setNewFilters((prev) => ({ ...prev, date: selectedDate }));
              }}
              format="DD - MM - YYYY"
            />
          </DemoContainer>
        </LocalizationProvider>

        {/* Number of passengers */}
        <div className="passenger-count">
          {/* Decrease passengers number */}
          <IconButton
            sx={{ mr: 1, ml: 1 }}
            className="icon-button"
            onClick={decreasePassengers}
          >
            <RemoveCircleOutlinedIcon sx={{ fontSize: 30 }} />
          </IconButton>

          {/* Display selected passengers number */}
          {/* <input
            type="text"
            placeholder="Nombre de passagers"
            value={
              newFilters.passengers + newFilters.passengers == 1
                ? " Passager"
                : " Passagers"
            }
            disabled
          /> */}

          <p className="passengers-number-field">
            <span>{newFilters.passengers}</span>
            &nbsp;
            {/* <span>
              {newFilters.passengers == 1
                ? newFilters.passengers + " Passager"
                : newFilters.passengers + " Passagers"}
            </span> */}
            <User className="UserIcon" size={18} />
          </p>

          {/* Increase passengers number */}
          <IconButton
            sx={{ mr: 1, ml: 1 }}
            className="icon-button"
            onClick={increasePassengers}
          >
            <AddCircleOutlinedIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </div>

        <button type="submit" className="search-bar-button">
          Rechercher
        </button>
      </form>
    </div>
  );
};
