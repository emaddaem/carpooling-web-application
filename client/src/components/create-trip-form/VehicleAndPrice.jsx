import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { Car, MapTrifold, Money, UsersFour } from "phosphor-react";
import { useNavigate } from "react-router-dom";

export const VehicleAndPrice = ({
  trip,
  handleChange,
  setVehicleName,
  DriverId,
}) => {
  const navigate = useNavigate();

  const [cookies, _] = useCookies(["access_token"]);

  const [vehicleExists, setVehicleExists] = useState(true);
  // const DriverId = 34;

  // if (DriverId) {
  // }

  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchvehicles = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5001/vehicle/get/${DriverId}`,
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );

        setVehicles(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchvehicles();
  }, []);

  const handleAddNewVehicule = () => {
    navigate("/add-vehicle");
  };

  const handleSetVehicleName = (event) => {
    const selectedId = event.target.value;

    vehicles.filter(
      (vehicle) =>
        selectedId == vehicle.ID &&
        setVehicleName(vehicle.Brand + " " + vehicle.Model)
    );
  };

  return (
    <>
      <div className="createTrip-form-row">
        {/* {vehicleExists ? ( */}
        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="VehicleId">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Car size={22} color="#2c38a7" /> &nbsp; Véhicule :
            </span>
          </label>
          <select
            className="createTrip-form-control"
            id="VehicleId"
            name="VehicleId"
            // value={trip.VehicleId}
            // onChange={handleChange}
            onChange={(event) => {
              handleChange(event);
              handleSetVehicleName(event);
            }}
            // required
          >
            <option value="">Selectionner un véhicule</option>
            {vehicles.map((vehicle) => (
              <option key={vehicle.ID} value={vehicle.ID}>
                {vehicle.Brand + " " + vehicle.Model}
              </option>
            ))}
          </select>
        </div>
        {/* ) : ( */}
        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="Price">
            Vous allez utliser un nouveau véhicule ?
          </label>
          <button
            type="button"
            className="add-new-vehicule"
            onClick={handleAddNewVehicule}
          >
            Ajouter un véhicule
          </button>
        </div>
        {/* )} */}
      </div>

      <div className="createTrip-form-row">
        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="NumberOfPlaces">
            <span style={{ display: "flex", alignItems: "center" }}>
              <UsersFour size={22} color="#2c38a7" /> &nbsp; Nombre de places :
            </span>
          </label>
          <input
            className="createTrip-form-control"
            type="number"
            id="NumberOfPlaces"
            name="NumberOfPlaces"
            value={trip.NumberOfPlaces}
            onChange={handleChange}
            max={4}
            min={1}
            // required
          />
        </div>

        <div className="createTrip-form-group">
          <label className="createTrip-form-label" htmlFor="Price">
            <span style={{ display: "flex", alignItems: "center" }}>
              <Money size={22} color="#2c38a7" /> &nbsp; Prix :
            </span>
          </label>
          <input
            className="createTrip-form-control"
            type="number"
            id="Price"
            name="Price"
            value={trip.Price}
            onChange={handleChange}
            min={0}
            max={500}
            // required
          />
        </div>
      </div>
    </>
  );
};
