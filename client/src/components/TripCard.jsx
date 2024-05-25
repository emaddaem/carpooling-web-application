import "../styles/tripcard.css";
import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";
import { format } from "date-fns";

import { Star } from "phosphor-react";
import { useNavigate } from "react-router-dom";

export const TripCard = (props) => {
  const navigate = useNavigate();

  const {
    TripId,
    DriverId,
    DepartureCity,
    CityToArrive,
    DepartureDateSeule,
    DepartureTimeSeule,
    ArrivalDateSeule,
    ArrivalTimeSeule,
    NumberOfPlaces,
    Price,
    // Description,
    // Status,
    // PassengerId,
    // Languages,
    // UserId,
    FirstName,
    // LastName,
    // Email,
    // PhoneNumber,
    Sexe,
    Avatar,
    // CIN,
    // Nationality,
    // BirthOfDate,
    journeyDuration,
  } = props.data;

  const navigateToTripDetailsPage = () => {
    navigate(`/trip/${TripId}`);
  };

  // we add "0 " to be considered as valid date
  const journeyDuration_h = `${format("0 " + journeyDuration, "HH").replace(
    /^0+/g,
    ""
  )}h${format("0 " + journeyDuration, "mm")}`;

  return (
    <button
      type="button"
      onClick={navigateToTripDetailsPage}
      className="trip-card-navigation-button"
    >
      <li key={TripId} className="trip-card-list__item">
        <ul className="trip-card-details">
          <li className="trip-card-details-row-1">
            {/* <ul> */}
            <div className="trip-card-details-column-1">
              <ul className="trip-card-info">
                <li className="trip-card-depart-date">{DepartureTimeSeule}</li>
                <li className="trip-card-journey_duration">
                  {journeyDuration_h}
                </li>
                <li className="trip-card-arrive-date">
                  {ArrivalDateSeule === DepartureDateSeule
                    ? ArrivalTimeSeule
                    // : ArrivalDateSeule + " " + ArrivalTimeSeule}
                    : ArrivalTimeSeule+ " (" + ArrivalDateSeule + ")" }
                </li>
              </ul>

              <ul className="trip-card-line-container">
                <li className="trip-card-line"></li>
              </ul>

              <ul className="trip-card-info">
                <li className="city-depart">{DepartureCity}</li>
                <li></li>
                <li className="city-arrive">{CityToArrive}</li>
              </ul>
            </div>

            <ul className="trip-card-details-column-2">
              <li className="number-of-places">
                {/* {NumberOfPlaces}&nbsp;
                <Users size={22} /> */}
                {NumberOfPlaces} places disponibles
              </li>
            </ul>
            {/* </ul> */}
          </li>

          <li className="trip-card-details-row-2">
            <ul className="driver-section">
              <li className="driver-info">
                <img
                  src={
                    Avatar
                      ? Avatar
                      : Sexe === "Femme"
                      ? default_female_avatar
                      : default_male_avatar
                  }
                  alt="Avatar par défaut"
                  className="driver-photo"
                />

                <div className="driver-name">
                  <span>{FirstName}</span>
                  <span className="driver-rate">
                    <Star size={18} color="gold" />
                    &nbsp;5,0
                  </span>
                </div>
              </li>
            </ul>

            <ul>
              <li className="price2">{Price} DH</li>
            </ul>
          </li>
        </ul>
      </li>
    </button>
  );
};
