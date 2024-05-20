import "../styles/SearchTrip.css";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { SearchFilterContext } from "../context/SearchFilterContext";
import { SearchBar } from "../components/SearchBar";
import { TripCard } from "../components/TripCard";

// Date elements and configuration
import dayjs from "dayjs";
import { format, parse } from "date-fns";

// Material UI elements
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";

// Phosphor-react icons
import { CalendarCheck, Clock, Coins, HourglassHigh } from "phosphor-react";

export const SearchTrip = () => {

  const { filters } = useContext(SearchFilterContext);

  const [trips, setTrips] = useState([]);

  const [sortValue, setSortValue] = useState("");

  // fetching trips data
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get("http://localhost:5001/trip/get");

        setTrips(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTrips();
  }, []);

  // Adding the new property 'Journey duration' to each trip object
  trips.forEach((trip) => {
    const departDateTime = trip.departDateSeule + " " + trip.departTimeSeule;
    const ArriveDateTime = trip.ArriveDateSeule + " " + trip.ArriveTimeSeule;
    const departDateTimeParsed = parse(
      departDateTime,
      "dd-MM-yyyy HH:mm",
      new Date()
    );
    const ArriveDateTimeParsed = parse(
      ArriveDateTime,
      "dd-MM-yyyy HH:mm",
      new Date()
    );

    const journeyDurationInMs = ArriveDateTimeParsed - departDateTimeParsed;

    const date = new Date(journeyDurationInMs);

    const formattedTime = `${
      format(date, "HH").replace(/^0+/g, "") - 1
    }:${format(date, "mm")}`;

    trip["journeyDuration"] = formattedTime;
  });

  // Sorting the trips fetched by a criteria
  const sortTrips = (criteria) => {
    setSortValue(criteria);
    // Implement sorting logic based on criteria (e.g., departure date, price)
    if (criteria === "depart-le-plus-tot") {
      // Sort by departure date (ascending)
      setTrips(
        [...trips].sort((a, b) => {
          const departDateTimeA = a.departDateSeule + " " + a.departTimeSeule;
          const departDateTimeB = b.departDateSeule + " " + b.departTimeSeule;

          const timeA = parse(departDateTimeA, "dd-MM-yyyy HH:mm", new Date());
          const timeB = parse(departDateTimeB, "dd-MM-yyyy HH:mm", new Date());

          return timeA - timeB; // Sort by difference in milliseconds
        })
      );
    } else if (criteria === "prix-le-plus-bas") {
      // Sort by price (ascending)
      setTrips([...trips].sort((a, b) => a.Price - b.Price));
    } else if (criteria === "trajet-le-plus-court") {
      // Sort by price (ascending)
      setTrips(
        [...trips].sort((a, b) => {
          const journeyDurationA = "01-01-1970 " + a.journeyDuration;
          const journeyDurationB = "01-01-1970 " + b.journeyDuration;

          const timeA = parse(journeyDurationA, "dd-MM-yyyy HH:mm", new Date());
          const timeB = parse(journeyDurationB, "dd-MM-yyyy HH:mm", new Date());

          return timeA - timeB; // Sort by difference in milliseconds
        })
      );
    }
  };

  // applying the filters on the trips fetched
  const filteredTrips = trips.filter((trip) => {
    return (
      // Check if trip matches departure, destination, date filters
      (trip.CityDepart === filters.departure || !filters.departure) && // Match departure or no filter applied
      (trip.CityArrive === filters.destination || !filters.destination) &&
      (trip.departDateSeule === filters.date.format("DD-MM-YYYY") ||
        !filters.date) &&
      (trip.NomberOfPlace === Number(filters.passengers) ||
        !Number(filters.passengers))
    );
  });

  // matching trips count
  const totalTrips = filteredTrips.length;

  const todayDate = dayjs(new Date()).format("DD-MM-YYYY");
  const tomorrowDate = dayjs(new Date(Date.now() + 24 * 60 * 60 * 1000)).format(
    "DD-MM-YYYY"
  );

  const filteredTrips2 = [
    {
      TripId: 2,
      CityDepart: "New York",
      CityArrive: "Los Angeles",
      departDateSeule: "01-06-2024",
      departTimeSeule: "08:00",
      ArriveDateSeule: "01-06-2024",
      ArriveTimeSeule: "11:00",
      NomberOfPlace: 2,
      Price: 150,
      FirstName: "John",
      Sexe: "Homme",
      Avatar: "",
      journeyDuration: "06:00",
    },
  ];

  const totalTrips2 = filteredTrips2.length;

  // const trip = {
  //   TripId: 12345,
  //   CityDepart: "New York",
  //   CityArrive: "Los Angeles",
  //   departDateSeule: "2024-06-01",
  //   departTimeSeule: "08:00",
  //   ArriveDateSeule: "2024-06-01",
  //   ArriveTimeSeule: "11:00",
  //   NomberOfPlace: 2,
  //   Price: 150.0,
  //   FirstName: "John",
  //   Sexe: "Homme",
  //   Avatar: "https://example.com/avatar.jpg",
  //   journeyDuration: "06:00",
  // };

  return (
    <section className="search-trip-page">
      <div className="hero">
        <h1 className="hero-title">Trouvez les trajets que vous désirez</h1>
      </div>

      <div className="sections-container">
        <section className="serach-bar">
          <SearchBar />
        </section>

        <section className="trips">
          <div className="sorting-trips">
            {/* <ul>
            <li>
              <input
                type="radio"
                name="sort-criteria"
                value="depart-le-plus-tot"
                checked={sortValue === "depart-le-plus-tot"}
                onChange={() => sortTrips("depart-le-plus-tot")}
              />
              Départ le plus tôt
            </li>

            <li>
              <input
                type="radio"
                name="sort-criteria"
                value="prix-le-plus-bas"
                checked={sortValue === "prix-le-plus-bas"}
                onChange={() => sortTrips("prix-le-plus-bas")}
              />
              Prix le plus bas
            </li>

            <li>
              <input
                type="radio"
                name="sort-criteria"
                value="trajet-le-plus-court"
                checked={sortValue === "trajet-le-plus-court"}
                onChange={() => sortTrips("trajet-le-plus-court")}
              />
              Trajet le plus court
            </li>
          </ul> */}

            <FormControl>
              <FormLabel id="demo-radio-buttons-group-label">
                Trier par :
              </FormLabel>
              <RadioGroup
                aria-labelledby="demo-radio-buttons-group-label"
                defaultValue="female"
                name="radio-buttons-group"
              >
                <FormControlLabel
                  name="sort-criteria"
                  value="depart-le-plus-tot"
                  checked={sortValue === "depart-le-plus-tot"}
                  onChange={() => sortTrips("depart-le-plus-tot")}
                  control={<Radio />}
                  label={
                    <div className="FormControlLabel">
                      <Clock className="FormControlLabelIcon" size={28} />
                      &nbsp;<span>Départ le plus tôt</span>
                    </div>
                  }
                />
                <FormControlLabel
                  name="sort-criteria"
                  value="prix-le-plus-bas"
                  checked={sortValue === "prix-le-plus-bas"}
                  onChange={() => sortTrips("prix-le-plus-bas")}
                  control={<Radio />}
                  label={
                    <div className="FormControlLabel">
                      <Coins className="FormControlLabelIcon" size={28} />
                      &nbsp;<span>Prix le plus bas</span>
                      {/* <span>{lowestPrice}</span> */}
                    </div>
                  }
                />
                <FormControlLabel
                  name="sort-criteria"
                  value="trajet-le-plus-court"
                  checked={sortValue === "trajet-le-plus-court"}
                  onChange={() => sortTrips("trajet-le-plus-court")}
                  control={<Radio />}
                  label={
                    <div className="FormControlLabel">
                      <HourglassHigh
                        className="FormControlLabelIcon"
                        size={28}
                      />
                      &nbsp;<span>Trajet le plus court</span>
                    </div>
                  }
                />
              </RadioGroup>
            </FormControl>
          </div>

          <div className="trips-container">
            <div className="heading-info">
              <h3 className="selectedDate">
                <CalendarCheck className="CalendarCheckIcon" size={26} />
                {filters.date.format("DD-MM-YYYY") === todayDate
                  ? "Aujourd'hui"
                  : filters.date.format("DD-MM-YYYY") === tomorrowDate
                  ? "Demain"
                  : "Le " + filters.date.format("DD-MM-YYYY")}
              </h3>

              <h3>
                {totalTrips > 1
                  ? totalTrips + " covoiturages"
                  : totalTrips > 0
                  ? totalTrips + " covoiturage"
                  : ""}
              </h3>
            </div>

            <div className="trip-list">
              {totalTrips2 > 0 ? (
                <ul className="trip-list__container">
                  {filteredTrips2.map((trip) => (
                    // Trip component
                    <TripCard data={trip} />
                  ))}

                  {/* {filteredTrips.map((trip) => {
                  if (trip.Price < lowestPrice) {
                    setLowestPrice(trip.Price);
                  }
                  // Trip component
                  return <Trip data={trip} />;                  
                })} */}
                </ul>
              ) : (
                <p className="no-trips-found">Aucun covoiturage trouvé !</p>
              )}
            </div>
          </div>
        </section>

        <section className="call-to-action">
          {/* <h2>Apprenez-en plus</h2>
        <p className="call-to-action-text">
          Paragraphe encourageant l'utilisateur à effectuer une action (par
          exemple, s'inscrire, télécharger, etc.).
        </p> */}
          {/* <button className="call-to-action-button">
          Bouton d'action (par exemple, "Démarrer", "Essayer gratuitement",
          etc.)
        </button> */}
        </section>
      </div>
    </section>
  );
};
