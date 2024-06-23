import React from "react";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

import { MapTrifold, Calendar } from "phosphor-react";

export const CitiesAndTimes = ({
  trip,
  handleChange,
  DepartureDate,
  ArrivalDate,
  setDepartureDate,
  setArrivalDate,
  setTrip,
}) => {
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

  return (
    <>
      <div className="createTrip-form-row">
        <div className="createTrip-form-group">
          {/* <MapTrifold size={22} color="#2c38a7" /> &nbsp; */}

          <label className="createTrip-form-label" htmlFor="DepartureCity">
            <span style={{ display: "flex", alignItems: "center" }}>
              <MapTrifold size={22} color="#2c38a7" /> &nbsp; Ville de départ :
            </span>
          </label>
          <select
            id="DepartureCity"
            name="DepartureCity"
            value={trip.DepartureCity}
            onChange={handleChange}
            required
          >
            <option value="">Selectionner une ville</option>
            {citites.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="CityToArrive">
            <span style={{ display: "flex", alignItems: "center" }}>
              <MapTrifold size={22} color="#2c38a7" /> &nbsp; Ville d'arrivée :
            </span>
          </label>
          <select
            id="CityToArrive"
            name="CityToArrive"
            value={trip.CityToArrive}
            onChange={handleChange}
            required
          >
            <option value="">Selectionner une ville</option>
            {citites.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Line in the middle */}
      <div
        className="createTrip-form-row"
        style={{ border: "1px solid #ddd", margin: "12px 14px" }}
      ></div>

      <div className="createTrip-form-row">
        <div className="createTrip-form-group">
          {/* <Calendar size={22} color="#2c38a7" /> &nbsp; */}

          <label className="createTrip-form-label" htmlFor="DepartureDate">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Calendar size={22} color="#2c38a7" /> &nbsp; Date de départ :
            </span>
          </label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateTimePicker"]}>
              <DateTimePicker
                className="datetime-picker"
                // label="Controlled picker"
                id="DepartureDate"
                name="DepartureDate"
                value={DepartureDate}
                onChange={(selectedDateTime) => {
                  setDepartureDate(selectedDateTime);
                  setTrip({
                    ...trip,
                    // DepartureDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
                    DepartureDate: selectedDateTime.format("YYYY-MM-DD HH:mm"),
                  });
                }}
                format="DD-MM-YYYY HH:mm"
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>

        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="ArrivalDate">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Calendar size={22} color="#2c38a7" /> &nbsp; Date d'arrivée :
            </span>
          </label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateTimePicker"]}>
              <DateTimePicker
                className="datetime-picker"
                // label="Controlled picker"
                id="ArrivalDate"
                name="ArrivalDate"
                value={ArrivalDate}
                onChange={(selectedDateTime) => {
                  setArrivalDate(selectedDateTime);
                  setTrip({
                    ...trip,
                    // ArrivalDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
                    ArrivalDate: selectedDateTime.format("YYYY-MM-DD HH:mm"),
                  });
                }}
                format="DD-MM-YYYY HH:mm"
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>
      </div>
    </>

    // <div>
    //   <div>
    //     <label htmlFor="DepartureCity">Departure City:</label>
    //     <select
    //       id="DepartureCity"
    //       name="DepartureCity"
    //       value={trip.DepartureCity}
    //       onChange={handleChange}
    //        required
    //     >
    //       <option value="">Selectionner une ville</option>
    //       {citites.map((city) => (
    //         <option key={city} value={city}>
    //           {city}
    //         </option>
    //       ))}
    //     </select>
    //   </div>

    //   <div>
    //     <label htmlFor="CityToArrive">Arrival City:</label>
    //     <select
    //       id="CityToArrive"
    //       name="CityToArrive"
    //       value={trip.CityToArrive}
    //       onChange={handleChange}
    //        required
    //     >
    //       <option value="">Selectionner une ville</option>
    //       {citites.map((city) => (
    //         <option key={city} value={city}>
    //           {city}
    //         </option>
    //       ))}
    //     </select>
    //   </div>

    //   <div>
    //     <label htmlFor="DepartureDate">Departure Date:</label>
    //     {/* <input
    //         type="date"
    //         id="DepartureDate"
    //         name="DepartureDate"
    //         value={trip.DepartureDate}
    //         onChange={handleChange}
    //          required
    //       /> */}
    //     <LocalizationProvider dateAdapter={AdapterDayjs}>
    //       <DemoContainer components={["DateTimePicker"]}>
    //         <DateTimePicker
    //           label="Controlled picker"
    //           id="DepartureDate"
    //           name="DepartureDate"
    //           value={DepartureDate}
    //           onChange={(selectedDateTime) => {
    //             setDepartureDate(selectedDateTime);
    //             setTrip({
    //               ...trip,
    //               DepartureDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
    //             });
    //           }}
    //           format="DD-MM-YYYY HH:mm"
    //         />
    //       </DemoContainer>
    //     </LocalizationProvider>
    //   </div>

    //   <div>
    //     <label htmlFor="ArrivalDate">Arrival Date:</label>
    //     {/* <input
    //         type="date"
    //         id="ArrivalDate"
    //         name="ArrivalDate"
    //         value={trip.ArrivalDate}
    //         onChange={handleChange}
    //          required
    //       /> */}
    //     <LocalizationProvider dateAdapter={AdapterDayjs}>
    //       <DemoContainer components={["DateTimePicker"]}>
    //         <DateTimePicker
    //           label="Controlled picker"
    //           id="ArrivalDate"
    //           name="ArrivalDate"
    //           value={ArrivalDate}
    //           onChange={(selectedDateTime) => {
    //             setArrivalDate(selectedDateTime);
    //             setTrip({
    //               ...trip,
    //               ArrivalDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
    //             });
    //           }}
    //           format="DD-MM-YYYY HH:mm"
    //         />
    //       </DemoContainer>
    //     </LocalizationProvider>
    //   </div>
    // </div>
  );
};
