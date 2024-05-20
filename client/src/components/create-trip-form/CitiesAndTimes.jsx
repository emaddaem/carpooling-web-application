import React from "react";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

import { MapTrifold, Calendar } from "phosphor-react";

export const CitiesAndTimes = ({
  trip,
  handleChange,
  DepartDate,
  ArriveDate,
  setDepartDate,
  setArriveDate,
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

          <label className="createTrip-form-label" htmlFor="CityDepart">
            <span style={{ display: "flex", alignItems: "center" }}>
              <MapTrifold size={22} color="#2c38a7" /> &nbsp; Ville de départ :
            </span>
          </label>
          <select
            id="CityDepart"
            name="CityDepart"
            value={trip.CityDepart}
            onChange={handleChange}
            // required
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
          <label className="createTrip-form-label" htmlFor="CityArrive">
            <span style={{ display: "flex", alignItems: "center" }}>
              <MapTrifold size={22} color="#2c38a7" /> &nbsp; Ville d'arrivée :
            </span>
          </label>
          <select
            id="CityArrive"
            name="CityArrive"
            value={trip.CityArrive}
            onChange={handleChange}
            // required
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

          <label className="createTrip-form-label" htmlFor="DepartDate">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Calendar size={22} color="#2c38a7" /> &nbsp; Date de départ :
            </span>
          </label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateTimePicker"]}>
              <DateTimePicker
                className="datetime-picker"
                // label="Controlled picker"
                id="DepartDate"
                name="DepartDate"
                value={DepartDate}
                onChange={(selectedDateTime) => {
                  setDepartDate(selectedDateTime);
                  setTrip({
                    ...trip,
                    DepartDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
                  });
                }}
                format="DD-MM-YYYY HH:mm"
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>

        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="ArriveDate">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Calendar size={22} color="#2c38a7" /> &nbsp; Date d'arrivée :
            </span>
          </label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateTimePicker"]}>
              <DateTimePicker
                className="datetime-picker"
                // label="Controlled picker"
                id="ArriveDate"
                name="ArriveDate"
                value={ArriveDate}
                onChange={(selectedDateTime) => {
                  setArriveDate(selectedDateTime);
                  setTrip({
                    ...trip,
                    ArriveDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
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
    //     <label htmlFor="CityDepart">Departure City:</label>
    //     <select
    //       id="CityDepart"
    //       name="CityDepart"
    //       value={trip.CityDepart}
    //       onChange={handleChange}
    //       // required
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
    //     <label htmlFor="CityArrive">Arrival City:</label>
    //     <select
    //       id="CityArrive"
    //       name="CityArrive"
    //       value={trip.CityArrive}
    //       onChange={handleChange}
    //       // required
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
    //     <label htmlFor="DepartDate">Departure Date:</label>
    //     {/* <input
    //         type="date"
    //         id="DepartDate"
    //         name="DepartDate"
    //         value={trip.DepartDate}
    //         onChange={handleChange}
    //         // required
    //       /> */}
    //     <LocalizationProvider dateAdapter={AdapterDayjs}>
    //       <DemoContainer components={["DateTimePicker"]}>
    //         <DateTimePicker
    //           label="Controlled picker"
    //           id="DepartDate"
    //           name="DepartDate"
    //           value={DepartDate}
    //           onChange={(selectedDateTime) => {
    //             setDepartDate(selectedDateTime);
    //             setTrip({
    //               ...trip,
    //               DepartDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
    //             });
    //           }}
    //           format="DD-MM-YYYY HH:mm"
    //         />
    //       </DemoContainer>
    //     </LocalizationProvider>
    //   </div>

    //   <div>
    //     <label htmlFor="ArriveDate">Arrival Date:</label>
    //     {/* <input
    //         type="date"
    //         id="ArriveDate"
    //         name="ArriveDate"
    //         value={trip.ArriveDate}
    //         onChange={handleChange}
    //         // required
    //       /> */}
    //     <LocalizationProvider dateAdapter={AdapterDayjs}>
    //       <DemoContainer components={["DateTimePicker"]}>
    //         <DateTimePicker
    //           label="Controlled picker"
    //           id="ArriveDate"
    //           name="ArriveDate"
    //           value={ArriveDate}
    //           onChange={(selectedDateTime) => {
    //             setArriveDate(selectedDateTime);
    //             setTrip({
    //               ...trip,
    //               ArriveDate: selectedDateTime.format("DD-MM-YYYY HH:mm"),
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
