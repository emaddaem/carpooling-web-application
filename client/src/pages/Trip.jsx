import "../styles/Trip.css";
import React, { useEffect, useState } from "react";
import car from "../assets/images/car.png";
import { Star } from "phosphor-react";
import { Phone } from "phosphor-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import axios from "axios";
// import { useCookies } from "react-cookie";

import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";

export const Trip = () => {
  const navigate = useNavigate();
  const [contactDriver, setContactDriver] = useState(false);
  // const [totalReservedSeats, setTotalReservedSeats] = useState(0);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);
  // const [cookies, _] = useCookies(["access_token"]);

  const { TripId } = useParams();

  const [TripData, setTripData] = useState({});

  // Fetch trip data based on the tripId
  useEffect(() => {
    // Replace with your data fetching logic
    const fetchTripData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5001/trip/get/${TripId}`
        );

        setTripData(response.data.results[0]);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTripData();
  }, [TripId]);

  // const journeyDuration_h = "12h12";

  const location = useLocation();
  const { value } = location.state || {};

  const journeyDuration = value;

  // we add "0 " to be considered as valid date
  let journeyDuration_h;

  if (journeyDuration != null) {
    journeyDuration_h = `${format("0 " + journeyDuration, "HH").replace(
      /^0+/g,
      ""
    )}h${format("0 " + journeyDuration, "mm")}`;
  }

  // useEffect(() => {
  //   const fetchTotalReservedSeats = async () => {
  //     try {
  //       const response = await axios.get(
  //         `http://localhost:5001/booking/total-reserved-seats/${TripId}`,
  //         {
  //           headers: { authorization: `Bearer ${cookies.access_token}` },
  //         }
  //       );

  //       // const { totalReservedSeats_data } = response.data.totalSeats;
  //       setTotalReservedSeats(response.data.totalSeats);
  //     } catch (error) {
  //       setError(error.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchTotalReservedSeats();
  // }, [TripId]);

  const requestBooking = () => {
    // navigate(`/booking-checkout`, { state: { value: TripId } });
    TripData["TripId"] = TripId;
    navigate(`/booking-checkout`, { state: TripData });
  };

  return (
    <div className="trip-container">
      {/* {totalReservedSeats == TripData.NumberOfPlaces && ( */}
      {TripData.availableSeats === 0 && (
        <div className="trip-all-seats-reserved">
          <p>Toutes les places ont été réservées</p>
        </div>
      )}
      <section className="trip-header">
        <h1>Le {TripData.DepartureDateSeule}</h1>
      </section>

      <section className="trip-main">
        <div className="trip-journey">
          <ul className="trip-info">
            <li className="trip-depart-date">{TripData.DepartureTimeSeule}</li>
            <li className="trip-journey_duration">{journeyDuration_h}</li>
            <li className="trip-arrive-date">
              {TripData.ArrivalDateSeule === TripData.DepartureDateSeule
                ? TripData.ArrivalTimeSeule
                : // : TripData.ArrivalDateSeule + " " + TripData.ArrivalTimeSeule}
                  TripData.ArrivalTimeSeule +
                  " (" +
                  TripData.ArrivalDateSeule +
                  ")"}
            </li>
          </ul>

          <ul className="trip-line-container">
            <li className="trip-line"></li>
          </ul>

          <ul className="trip-info">
            <li className="trip-city-depart">{TripData.DepartureCity}</li>
            <li></li>
            <li className="trip-city-arrive">{TripData.CityToArrive}</li>
          </ul>
        </div>

        <div className="trip-price">
          <p>Prix total pour 1 passager</p>
          <p className="trip-price-amount">{TripData.Price} DH</p>
        </div>

        <hr />

        <div className="trip-driver-info">
          <img
            src={
              TripData.Avatar
                ? TripData.Avatar
                : TripData.Sexe === "Femme"
                ? default_female_avatar
                : default_male_avatar
            }
            alt="Conducteur"
            className="trip-driver-profile-img"
          />

          <div className="trip-details">
            <h2>{TripData.FirstName}</h2>
            {TripData.DriverRating !== 0 && (
              <p className="trip-driver-rate">
                <Star size={18} color="gold" />
                &nbsp; {TripData.DriverRating}
              </p>
            )}

            {/* <ul>
              <li>Profil Vérifié</li>
              <li>N'annule jamais ses trajets</li>
            </ul> */}
            <p>
              Votre réservation sera confirmée lorsque le conducteur acceptera
              votre demande
            </p>
            <p>Max. 2 à l'arrière</p>

            {!contactDriver ? (
              <button
                style={{ display: "flex" }}
                className="trip-contact-driver"
                onClick={() => {
                  setContactDriver(true);
                }}
              >
                <Phone size={24} />
                Contacter {TripData.FirstName}
              </button>
            ) : (
              <h3 style={{ display: "flex" }}>
                <Phone size={28} /> {TripData.PhoneNumber}
              </h3>
            )}
          </div>
        </div>

        <div className="trip-car-info">
          {/* <div style={{ display: "flex", alignItems: "center" }}>
            <h3>
              <Car size={22} />
              &nbsp;Véhicule :
            </h3>
            &nbsp;
            <p>DACIA SANDERO</p>
          </div> */}
          {/* <div style={{ display: "flex", alignItems: "center" }}> */}
          <h3>
            <img src={car} alt="car" className="trip-driver-profile-img" />
            {TripData.Brand + " " + TripData.Model}
          </h3>
          &nbsp;
          <div style={{ display: "flex", alignItems: "center" }}>
            <h4>Couleur du véhicule :</h4>
            &nbsp;
            <p>{TripData.Color}</p>
          </div>
        </div>

        <hr />

        <div className="trip-description">
          <h3>A propos :</h3>
          <p>
            {TripData.Description}
            {/* Bonjour à tous !
            <br />
            Je propose un trajet en covoiturage de Rabat à Tanger ce samedi 26
            mai. Le départ est prévu à 18h00 depuis le centre-ville de Rabat,
            avec un point de rendez-vous flexible selon votre convenance. Nous
            prendrons l'autoroute pour un voyage rapide et confortable, avec une
            arrivée estimée à Tanger vers 21h46.
            <br />
            Je conduis une berline spacieuse et bien entretenue, offrant quatre
            places disponibles pour les passagers. Je suis un conducteur
            expérimenté et respectueux des règles de la route, et je m'efforce
            de créer une ambiance conviviale et détendue pendant le trajet. Des
            pauses sont prévues en route pour se dégourdir les jambes et prendre
            un café.
            <br />
            Les frais de participation sont de 150 MAD par personne, couvrant
            une partie des frais de carburant et de péage. Chaque passager
            pourra apporter un petit bagage. Pour toute question ou pour
            réserver votre place, n'hésitez pas à me contacter via téléphone au
            numéro 0625366958.
            <br />
            Au plaisir de faire route ensemble ! */}
          </p>
        </div>

        {/* {totalReservedSeats < TripData.NumberOfPlaces && ( */}
        {TripData.availableSeats > 0 && (
          <button className="trip-reservation-button" onClick={requestBooking}>
            Demande de réservation
          </button>
        )}
      </section>

      <section className="trip-footer">
        {/* <ul>
          <li>Transparence des plateformes</li>
          <li>Informations légales</li>
          <li>Paramètres des cookies</li>
        </ul>
        <p>BlaBlaCar, 2024 ©</p> */}
      </section>
    </div>
    // <div>tett</div>
  );
};
