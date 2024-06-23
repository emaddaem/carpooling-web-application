import "../styles/tripcard.css";
import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";
import { format, parse } from "date-fns";

import { Star } from "phosphor-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCookies } from "react-cookie";

export const TripCard = (props) => {
  const navigate = useNavigate();
  const [totalReservedSeats, setTotalReservedSeats] = useState(0);
  const [cookies, _] = useCookies(["access_token"]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    Status,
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
    DriverRating,
    availableSeats,
  } = props.data;

  // console.log("miaw " + availableSeats)

  // ---------------- ---------------- ---------------- ---------------- ----------------

  const DepartureDateTime = DepartureDateSeule + " " + DepartureTimeSeule;
  const ArrivalDateTime = ArrivalDateSeule + " " + ArrivalTimeSeule;

  const DepartureDateTimeParsed = parse(
    DepartureDateTime,
    "dd-MM-yyyy HH:mm",
    new Date()
  );

  const ArrivalDateTimeParsed = parse(
    ArrivalDateTime,
    "dd-MM-yyyy HH:mm",
    new Date()
  );

  const journeyDurationInMs = ArrivalDateTimeParsed - DepartureDateTimeParsed;

  const date = new Date(journeyDurationInMs);

  const formattedTime = `${format(date, "HH").replace(/^0+/g, "") - 1}:${format(
    date,
    "mm"
  )}`;

  // trip["journeyDuration"] = formattedTime;
  props.data.journeyDuration = formattedTime;

  // ---------------- ---------------- ---------------- ---------------- ----------------

  let journeyDuration_h;

  // we add "0 " to be considered as valid date
  if (journeyDuration != null) {
    journeyDuration_h = `${format("0 " + journeyDuration, "HH").replace(
      /^0+/g,
      ""
    )}h${format("0 " + journeyDuration, "mm")}`;
  }

  const navigateToTripDetailsPage = () => {
    // navigate(`/trip/${TripId}`);
    navigate(`/trip/${TripId}`, { state: { value: journeyDuration } });
  };

  // ---------------- ---------------- ---------------- ---------------- ----------------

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

  // const numberOfAvailablePlaces = NumberOfPlaces - totalReservedSeats;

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
                    : // : ArrivalDateSeule + " " + ArrivalTimeSeule}
                      ArrivalTimeSeule + " (" + ArrivalDateSeule + ")"}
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

                {/* {NumberOfPlaces +
                  (NumberOfPlaces > 1
                    ? " places disponibles"
                    : " place disponible")} */}

                {/* {availableSeats == 0
                  ? "Complété"
                  : availableSeats +
                    (availableSeats > 1
                      ? " places disponibles"
                      : " place disponible")} */}

                {Status === 1
                  ? "Terminé"
                  : availableSeats == 0
                  ? "Complété"
                  : availableSeats +
                    (availableSeats > 1
                      ? " places disponibles"
                      : " place disponible")}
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
                  {DriverRating > 0 && (
                    <span className="driver-rate">
                      <Star size={18} color="gold" />
                      {/* &nbsp;{DriverRating} */}
                      &nbsp;{DriverRating}
                    </span>
                  )}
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
