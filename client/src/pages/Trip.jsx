import "../styles/Trip.css";
import React, { useEffect, useState } from "react";
import car from "../assets/images/car.png";
import { Star } from "phosphor-react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import axios from "axios";
import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";

export const Trip = () => {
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

  // console.log(TripData.DepartureTimeSeule);
  // console.log(TripData.DriverId);

  /*const TripData = {
    TripId: 2,
    DepartureCity: "New York",
    CityToArrive: "Los Angeles",
    DepartureDateSeule: "01-06-2024",
    DepartureTimeSeule: "08:00",
    ArrivalDateSeule: "01-06-2024",
    ArrivalTimeSeule: "11:00",
    NumberOfPlaces: 2,
    Price: 150.0,
    FirstName: "John",
    Sexe: "Homme",
    Avatar: "",
    journeyDuration: "06:00",
  };*/

  // we add "0 " to be considered as valid date
  // const journeyDuration_h = `${format(
  //   "0 " + TripData.journeyDuration,
  //   "HH"
  // ).replace(/^0+/g, "")}h${format("0 " + TripData.journeyDuration, "mm")}`;

  const journeyDuration_h = "12h12";

  return (
    <div className="trip-container">
      <section className="trip-header">
        <h1>Mer. 15 mai</h1>
      </section>

      <section className="trip-main">
        <div className="trip-journey">
          <ul className="trip-info">
            <li className="trip-depart-date">{TripData.DepartureTimeSeule}</li>
            <li className="trip-journey_duration">{journeyDuration_h}</li>
            <li className="trip-arrive-date">
              {TripData.ArrivalDateSeule === TripData.DepartureDateSeule
                ? TripData.ArrivalTimeSeule
                // : TripData.ArrivalDateSeule + " " + TripData.ArrivalTimeSeule}
                : TripData.ArrivalTimeSeule+ " (" + TripData.ArrivalDateSeule + ")" }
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
            {TripData.Brand + " " + TripData.Model}
          </h3>
          &nbsp;
          <div style={{ display: "flex", alignItems: "center" }}>
            <h4>Couleur du véhicule :</h4>
            &nbsp;
            <p>{TripData.Color}</p>
          </div>
        </div>

        <div className="trip-description">
          <h3>A propos :</h3>
          <p>
            {TripData.Description}
            <br />
            Votre réservation sera confirmée lorsque le conducteur acceptera
            votre demande Max. 2 à l'arrièreVotre réservation sera confirmée
            lorsque le conducteur acceptera votre demande Max. 2 à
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
    // <div>tett</div>
  );
};
