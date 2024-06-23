import "../styles/BookingCheckout.css";
import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { SearchFilterContext } from "../context/SearchFilterContext";
import { useCookies } from "react-cookie";
import { IconButton } from "@mui/material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import RemoveCircleOutlinedIcon from "@mui/icons-material/RemoveCircleOutlined";
import { User } from "phosphor-react";

export const BookingCheckout = () => {
  const { filters } = useContext(SearchFilterContext);
  const [error, setError] = useState(null); // Add state for error message
  const navigate = useNavigate();
  const [cookies, _] = useCookies(["access_token"]);
  const [selectedNumberOfPassengers, setSelectedNumberOfPassengers] = useState(
    filters.passengers
  );

  //   const location = useLocation();
  //   const { value } = location.state || {};
  //   const TripId = value;
  const location = useLocation();
  const { state } = location;

  const bookTrip = async (event) => {
    event.preventDefault();

    const bookingData = {
      TripId: state.TripId,
      // NumberOfPassengers: filters.passengers,
      NumberOfPassengers: selectedNumberOfPassengers,
    };

    if (cookies.access_token == null) {
      navigate("/login");
    }

    try {
      await axios.post(
        "http://localhost:5001/booking/add",
        { ...bookingData },
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );

      alert("Votre demande de réservation a bien été envoyée !");
      navigate(`/trip/${state.TripId}`);
    } catch (error) {
      // console.error(error);
      setError(error.response?.data?.error || "Une erreur est survenue");
    }
  };

  // const increasePassengers = () => {
  //   selectedNumberOfPassengers < 6 &&
  //     setSelectedNumberOfPassengers((prev) => ({
  //       ...prev,
  //       passengers: selectedNumberOfPassengers + 1,
  //     }));
  // };
  // const decreasePassengers = () => {
  //   selectedNumberOfPassengers > 1 &&
  //     setSelectedNumberOfPassengers((prev) => ({
  //       ...prev,
  //       passengers: selectedNumberOfPassengers - 1,
  //     }));
  // };

  const increasePassengers = () => {
    selectedNumberOfPassengers < state.availableSeats &&
      setSelectedNumberOfPassengers(selectedNumberOfPassengers + 1);
  };
  const decreasePassengers = () => {
    selectedNumberOfPassengers > 1 &&
      setSelectedNumberOfPassengers(selectedNumberOfPassengers - 1);
  };

  return (
    <div className="booking-checkout-container">
      <h1>Vérifiez vos informations de réservation</h1>

      <div className="reservation-details">
        <div className="date-time">
          <h3>
            <strong>{state.DepartureDateSeule}</strong>
          </h3>

          <p>
            {state.DepartureTimeSeule}{" "}
            <span className="location">{state.DepartureCity}</span>
          </p>

          <p>
            {state.ArrivalTimeSeule}{" "}
            <span className="location">{state.CityToArrive}</span>
          </p>
        </div>

        <hr />

        <div className="price-summary">
          <h3>Récapitulatif du prix</h3>

          {/* <p>Pour {filters.passengers} passagers</p> */}
          <p>Pour 1 pasager</p>

          <p className="price">{state.Price} DH</p>

          {/* <p>
            <span className="location">Nombre de places disponibles :</span>
            {state.availableSeats}
          </p> */}
        </div>

        <hr />

        <div>
          <p>
            Nombre de passagers :
            <span className="location"> {selectedNumberOfPassengers}</span>
          </p>

          {selectedNumberOfPassengers <= state.availableSeats &&
            state.availableSeats > 1 && (
              <div className="adjust-passengers-number">
                <IconButton
                  sx={{ mr: 1, ml: 1 }}
                  // className="icon-button"
                  onClick={decreasePassengers}
                >
                  <RemoveCircleOutlinedIcon sx={{ fontSize: 30 }} />
                </IconButton>

                <IconButton
                  sx={{ mr: 1, ml: 1 }}
                  // className="icon-button"
                  onClick={increasePassengers}
                >
                  <AddCircleOutlinedIcon sx={{ fontSize: 30 }} />
                </IconButton>
              </div>
            )}
        </div>

        <hr />

        <div>
          <p>
            <strong>Prix total</strong>
          </p>
          <p className="price">{state.Price * selectedNumberOfPassengers} DH</p>
        </div>
      </div>
      <div className="continue-button">
        <button onClick={bookTrip}>Réserver</button>
      </div>
    </div>
  );
};
