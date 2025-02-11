import "../styles/MyBookings.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { TripCard } from "../components/TripCard";
import dayjs from "dayjs";

import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
export const MyBookings = () => {
  const [pendingBookings, setPendingBookings] = useState([]);
  const [confirmedBookings, setConfirmedBookings] = useState([]);
  // const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cookies, _] = useCookies(["access_token"]);

  const [value, setValue] = React.useState(2);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/booking/passenger-bookings",
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );

        // const bookings = await response.json();
        const bookings = await response.data.results;
        // const waitingConfirmation = bookings.filter((booking) => booking.Status === 0);
        const pending = bookings.filter((booking) => booking.Status === 0 && booking.trip[0].Status ===0);
        const confirmed = bookings.filter((booking) => booking.Status === 1 || booking.trip[0].Status ===1);
        setPendingBookings(pending);
        setConfirmedBookings(confirmed);
      } catch (error) {
        setError(error.message);
      }
      // finally {
      //   setLoading(false);
      // }
    };

    fetchBookings();
  }, []);

  // if (loading) {
  //   return <p>Loading bookings...</p>;
  // }

  if (error) {
    return <p>Error loading bookings: {error}</p>;
  }

  const handleCancelBooking = async (bookingId) => {
    // Afficher une boîte de dialogue de confirmation
    const confirmDeletion = window.confirm(
      "Êtes-vous sûr de vouloir annuler cette réservation ?"
    );

    if (confirmDeletion) {
      try {
        const response = await axios.delete(
          `http://localhost:5001/booking/delete/${bookingId}`,
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );

        if (response.status === 200) {
          // Mise à jour des réservations après l'annulation
          setPendingBookings((prevBookings) =>
            prevBookings.filter((booking) => booking.ID !== bookingId)
          );
        } else {
          console.error(
            "Erreur lors de l'annulation de la réservation:",
            response.data.error
          );
        }
      } catch (error) {
        console.error("Erreur lors de l'annulation de la réservation:", error);
      }
    }
  };

  const handleReviewSubmit = async (event, TripId, note) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        `http://localhost:5001/review/add`,
        {
          TripId: TripId,
          Note: note,
        },
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );

      if (response.status === 201) {
        console.log("Évaluation soumise avec succès");
      } else {
        console.error(
          "Erreur lors de la soumission de l'évaluation:",
          response.data.error
        );
      }
    } catch (error) {
      console.error("Erreur lors de la soumission de l'évaluation:", error);
    }
  };

  // pendingBookings.map((booking) => {
  //   console.log(booking.trip[0].Status)
  // })

  return (
    <div className="bookings-container">
      <div className="pending-reservations">
        <h2 className="section-title">Demandes de réservation</h2>
        {pendingBookings.length > 0 ? (
          <ul className="bookings-list">
            {pendingBookings.map((booking) => (
              <li key={booking.ID} className="booking-item">
                <div className="booking-info">
                  <span className="booking-detail">
                    {/* Date de réservation: {booking.CreatedAt} */}
                    <h3>Date de réservation :</h3>&nbsp;
                    {dayjs(booking.CreatedAt).format("DD-MM-YYYY")}
                  </span>

                  <span className="booking-detail">
                    <h3>Nombre de places réservées :</h3>&nbsp;
                    {booking.NumberOfPassengers}
                  </span>

                  <span className="booking-detail">
                    <h3>Prix total :</h3>&nbsp;
                    {booking.trip[0].Price * booking.NumberOfPassengers} DH
                  </span>
                </div>

                <hr></hr>

                <span className="booking-detail">
                  <h3>Date de départ :</h3>&nbsp;
                  {booking.trip[0].DepartureDateSeule}
                </span>

                <TripCard data={booking.trip[0]} />

                <button
                  className="cancel-button"
                  onClick={() => handleCancelBooking(booking.ID)}
                >
                  Annuler la réservation
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-bookings">Aucune demande de réservation</p>
        )}
      </div>

      <div className="confirmed-reservations">
        <h2 className="section-title">Mes réservations</h2>
        {confirmedBookings.length > 0 ? (
          <ul className="bookings-list">
            {confirmedBookings.map((booking) => (
              <li key={booking.ID} className="booking-item">
                <div className="booking-info">
                  <span className="booking-detail">
                    <h3>Date de réservation :</h3>&nbsp;
                    {dayjs(booking.CreatedAt).format("DD-MM-YYYY")}
                  </span>

                  <span className="booking-detail">
                    <h3>Nombre de places réservées :</h3>&nbsp;
                    {booking.NumberOfPassengers}
                  </span>

                  <span className="booking-detail">
                    <h3>Prix total :</h3>&nbsp;
                    {booking.trip[0].Price * booking.NumberOfPassengers} DH
                  </span>
                </div>

                <hr></hr>

                <span className="booking-detail">
                  <h3>Date de départ :</h3>&nbsp;
                  {booking.trip[0].DepartureDateSeule}
                </span>

                <TripCard data={booking.trip[0]} />

                {/* {booking.trip[0].Status === 1 && booking.hasRated == null && ( */}
                {booking.hasRated == null && booking.trip[0].Status == 1 && (
                  <form
                    onSubmit={(event) =>
                      handleReviewSubmit(
                        event,
                        booking.TripId,
                        event.target.note.value
                      )
                    }
                  >
                    {/* <label htmlFor={`note-${booking.ID}`}>Évaluation :</label> */}
                    {/* <select id={`note-${booking.ID}`} name="note" required>
                    <option value="">Choisir une note</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                  </select> */}
                    <Box
                      sx={{
                        "& > legend": { mt: 2 },
                      }}
                    >
                      <Typography
                        htmlFor={`note-${booking.ID}`}
                        component="legend"
                      >
                        Comment évaluez-vous ce trajet ?
                      </Typography>
                      <Rating
                        name="note"
                        value={value}
                        onChange={(event, newValue) => {
                          setValue(newValue);
                        }}
                      />
                    </Box>
                    <button type="submit" className="submit-review-button">
                      Soumettre l'évaluation
                    </button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-bookings">Aucune réservation</p>
        )}
      </div>
    </div>
  );
};
