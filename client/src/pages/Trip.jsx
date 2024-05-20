import "../styles/Trip.css";
import React from "react";
import default_male_avatar from "../assets/images/default-male-avatar.png";
import car from "../assets/images/car.png";
import { Star } from "phosphor-react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";

export const Trip = () => {
  const { TripId } = useParams();

  const TripData = {
    TripId: 2,
    CityDepart: "New York",
    CityArrive: "Los Angeles",
    departDateSeule: "01-06-2024",
    departTimeSeule: "08:00",
    ArriveDateSeule: "01-06-2024",
    ArriveTimeSeule: "11:00",
    NomberOfPlace: 2,
    Price: 150.0,
    FirstName: "John",
    Sexe: "Homme",
    Avatar: "",
    journeyDuration: "06:00",
  };

  // we add "0 " to be considered as valid date
  const journeyDuration_h = `${format(
    "0 " + TripData.journeyDuration,
    "HH"
  ).replace(/^0+/g, "")}h${format("0 " + TripData.journeyDuration, "mm")}`;

  return (
    <div className="trip-container">
      <section className="trip-header">
        <h1>Mer. 15 mai</h1>
      </section>

      <section className="trip-main">
        <div className="trip-journey">
          <ul className="trip-info">
            <li className="trip-depart-date">{TripData.departTimeSeule}</li>
            <li className="trip-journey_duration">{journeyDuration_h}</li>
            <li className="trip-arrive-date">
              {TripData.ArriveDateSeule === TripData.departDateSeule
                ? TripData.ArriveTimeSeule
                : TripData.ArriveDateSeule + " " + TripData.ArriveTimeSeule}
            </li>
          </ul>

          <ul className="trip-line-container">
            <li className="trip-line"></li>
          </ul>

          <ul className="trip-info">
            <li className="trip-city-depart">{TripData.CityDepart}</li>
            <li></li>
            <li className="trip-city-arrive">{TripData.CityArrive}</li>
          </ul>
        </div>

        <div className="trip-price">
          <p>Prix total pour 1 passager</p>
          <p className="trip-price-amount">{TripData.Price} DH</p>
        </div>

        <div className="trip-driver-info">
          <img
            src={default_male_avatar}
            alt="Driver Profile"
            className="trip-driver-profile-img"
          />

          <div className="trip-details">
            <h2>Samir</h2>
            <p className="trip-driver-rate">
              <Star size={18} color="gold" />
              &nbsp;5,0
            </p>
            {/* <ul>
              <li>Profil Vérifié</li>
              <li>N'annule jamais ses trajets</li>
            </ul> */}
            <p>
              Votre réservation sera confirmée lorsque le conducteur acceptera
              votre demande
            </p>
            <p>Max. 2 à l'arrière</p>

            <button className="trip-contact-driver">Contacter Samir</button>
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
            DACIA SANDERO
          </h3>
          &nbsp;
          {/* <p>DACIA SANDERO</p> */}
          {/* </div> */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <h4>Couleur du véhicule :</h4>
            &nbsp;
            <p>Vert foncé</p>
          </div>
        </div>

        <div className="trip-description">
          <h3>A propos :</h3>
          <p>
            Votre réservation sera confirmée lorsque le conducteur acceptera
            votre demande Max. 2 à l'arrièreVotre réservation sera confirmée
            lorsque le conducteur acceptera votre demande Max. 2 à
            l'arrièreVotre réservation sera confirmée lorsque le conducteur
            acceptera votre demande Max. 2 à l'arrière Votre réservation sera
            confirmée lorsque le conducteur acceptera votre demande Max. 2 à
            l'arrière
          </p>
        </div>

        <button className="trip-reservation-button">
          Demande de réservation
        </button>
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
  );
};
