import "../styles/MyTrips.css";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";

import { TripCard } from "../components/TripCard";
import { LoadingPage } from "../components/LoadingPage";

export const MyTrips = () => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["access_token"]);
  const [error, setError] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [DriverId, setDriverId] = useState(null);

  // Vérifier si l'utilisateur est un conducteur ou un simple passager
  useEffect(() => {
    const getDriverId = async () => {
      try {
        const response = await axios.get("http://localhost:5001/driver/getId", {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        });

        setDriverId(response.data);

        setTimeout(() => {
          response.data == null && navigate("/become-driver");
          setIsLoading(false); // Set loading to false after data is fetched
        }, 300);
      } catch (error) {
        console.error(error);
      }
    };

    getDriverId();
  }, []);

  const [ongoingTrips, setOngoingTrips] = useState([]);
  const [completedTrips, setCompletedTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [bookings, setBookings] = useState([]);

  // Récupérer les trajets créés par le conducteur l'utilisateur connécté
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/trip/get-driver-trips",
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );
        const trips = response.data.results;
        const ongoing = trips.filter((trip) => trip.Status === 0);
        const completed = trips.filter((trip) => trip.Status === 1);

        setOngoingTrips(ongoing);
        setCompletedTrips(completed);
      } catch (error) {
        setError(error.response?.data?.error || "Une erreur est survenue");
      }
    };

    fetchTrips();
  }, [cookies.access_token]);

  const handleCancelTrip = async (tripId) => {
    if (window.confirm("Êtes-vous sûr de vouloir annuler ce trajet ?")) {
      try {
        await axios.delete(`http://localhost:5001/trip/delete/${tripId}`, {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        });

        setOngoingTrips(ongoingTrips.filter((trip) => trip.TripId !== tripId));
      } catch (error) {
        console.error("Erreur lors de l'annulation du trajet:", error);
      }
    }
  };

  const handleTripComplete = async (tripId) => {
    if (window.confirm("Confirmez-vous que ce trajet est terminé ?")) {
      try {
        await axios.patch(
          `http://localhost:5001/trip/update-status/${tripId}`,
          { status: 1 },
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );
        // Move the trip to completed trips after marking it as complete
        const completedTrip = ongoingTrips.find(
          (trip) => trip.TripId === tripId
        );
        setOngoingTrips(ongoingTrips.filter((trip) => trip.TripId !== tripId));
        setCompletedTrips([...completedTrips, { ...completedTrip, Status: 1 }]);
      } catch (error) {
        console.error(
          "Erreur lors de la mise à jour du statut du trajet:",
          error
        );
      }
    }
  };

  const handleUpdateTrip = async (trip) => {
    navigate(`/update-trip`, { state: trip });
  };

  // if (loading) {
  //   return <p>Chargement des trajets...</p>;
  // }

  // if (error) {
  //   return <p>Erreur: {error}</p>;
  // }

  const handleViewBookings = async (tripId) => {
    console.log("handleViewBookings " + tripId);
    if (selectedTripId === tripId) {
      setSelectedTripId(null);
      setBookings([]);
      return;
    }
    try {
      const response = await axios.get(
        `http://localhost:5001/booking/trip-bookings/${tripId}`,
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );
      setBookings(response.data.results);

      setSelectedTripId(tripId);
    } catch (error) {
      console.error("Erreur lors de la récupération des réservations:", error);
    }
  };

  const handleConfirmBooking = async (bookingId) => {
    if (window.confirm("Voulez-vous bien confirmer cette réservation ?")) {
      try {
        await axios.post(
          `http://localhost:5001/booking/update/${bookingId}`,
          { status: 1 },
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );
        // Refresh the bookings after confirmation
        setBookings(
          bookings.map((booking) =>
            booking.ID === bookingId ? { ...booking, Status: 1 } : booking
          )
        );
      } catch (error) {
        console.error(
          "Erreur lors de la confirmation de la réservation:",
          error
        );
      }
    }
  };

  const handleRejectBooking = async (bookingId) => {
    if (window.confirm("Voulez-vous bien rejeter cette réservation ?")) {
      try {
        await axios.post(
          `http://localhost:5001/booking/update/${bookingId}`,
          { status: -2 },
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );

        setBookings(bookings.filter((booking) => booking.ID !== bookingId));
      } catch (error) {
        console.error("Erreur lors du rejet de la réservation:", error);
      }
    }
  };

  console.log(completedTrips)

  return (
    <>
      {isLoading ? (
        <LoadingPage />
      ) : (
        <div className="my-trips-container">
          <div className="ongoingTrips">
            <h2 className="section-title">Mes trajets en cours</h2>
            {ongoingTrips.length > 0 ? (
              <ul className="trips-list">
                {ongoingTrips.map((trip) => (
                  <li key={trip.TripId} className="trip-item">
                    <h3>Le {trip.DepartureDateSeule}</h3>
                    <TripCard data={trip} />
                    <div className="trip-actions">
                      <button
                        onClick={() => handleCancelTrip(trip.TripId)}
                        className="action-button cancel-button"
                      >
                        Annuler le trajet
                      </button>
                      <button
                        onClick={() => handleViewBookings(trip.TripId)}
                        className="action-button"
                      >
                        Voir les réservations
                      </button>
                      <button
                        onClick={() => handleUpdateTrip(trip)}
                        className="action-button update-button"
                      >
                        Modifier le trajet
                      </button>
                      <button
                        onClick={() => handleTripComplete(trip.TripId)}
                        className="action-button terminated-button"
                      >
                        Le trajet est terminé
                      </button>
                    </div>

                    {selectedTripId === trip.TripId && (
                      <div className="bookings-list-container">
                        <h3>Réservations en attente</h3>
                        {bookings.filter((booking) => booking.Status === 0)
                          .length > 0 ? (
                          <ul className="bookings-list">
                            {bookings
                              .filter((booking) => booking.Status === 0)
                              .map((booking) => (
                                <li key={booking.ID} className="booking-item">
                                  <img
                                    src={
                                      booking.passenger[0].Avatar
                                        ? booking.passenger[0].Avatar
                                        : booking.passenger[0].Sexe === "Femme"
                                        ? default_female_avatar
                                        : default_male_avatar
                                    }
                                    alt={`${booking.passenger[0].FirstName}'s avatar`}
                                    className="booking-avatar"
                                  />

                                  <span className="booking-name">
                                    {booking.passenger[0].FirstName}
                                  </span>
                                  <button
                                    onClick={() =>
                                      handleConfirmBooking(booking.ID)
                                    }
                                    className="confirm-button"
                                  >
                                    Confirmer
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleRejectBooking(booking.ID)
                                    }
                                    className="reject-button"
                                  >
                                    Rejeter
                                  </button>
                                </li>
                              ))}
                          </ul>
                        ) : (
                          <p className="no-bookings">
                            Aucune réservation en attente
                          </p>
                        )}
                        <h3>Réservations confirmées</h3>
                        {bookings.filter((booking) => booking.Status === 1)
                          .length > 0 ? (
                          <ul className="bookings-list">
                            {bookings
                              .filter((booking) => booking.Status === 1)
                              .map((booking) => (
                                <li key={booking.ID} className="booking-item">
                                  <img
                                    src={
                                      booking.passenger[0].Avatar
                                        ? booking.passenger[0].Avatar
                                        : booking.passenger[0].Sexe === "Femme"
                                        ? default_female_avatar
                                        : default_male_avatar
                                    }
                                    alt={`${booking.passenger[0].FirstName}'s avatar`}
                                    className="booking-avatar"
                                  />
                                  <span className="booking-name">
                                    {booking.passenger[0].FirstName}
                                  </span>{" "}
                                </li>
                              ))}
                          </ul>
                        ) : (
                          <p className="no-bookings">
                            Aucune réservation confirmée
                          </p>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-trips">Aucun trajet en cours</p>
            )}
          </div>

          <div className="completedTrips">
            <h2 className="section-title">Mes trajets terminés</h2>
            {completedTrips.length > 0 ? (
              <ul className="trips-list">
                {completedTrips.map((trip) => (
                  <li key={trip.TripId} className="trip-item">
                    <h3>Le {trip.DepartureDateSeule}</h3>
                    <TripCard data={trip} />
                    <div className="trip-actions">
                      {/* <button
                        onClick={() => console.log("Voir les réservations")}
                        className="action-button"
                      >
                        Voir les réservations
                      </button> */}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-trips">Aucun trajet terminé</p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
