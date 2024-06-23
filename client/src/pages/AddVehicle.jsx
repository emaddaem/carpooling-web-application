import "../styles/AddVehicle.css";

import axios from "axios";
import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export const AddVehicle = () => {
  const navigate = useNavigate();

  const [error, setError] = useState(null);
  const [cookies, _] = useCookies(["access_token"]);

  const [vehicle, setVehicle] = useState({
    brand: "",
    model: "",
    type: "",
    color: "",
    numberPlate: "",
    YearOfRegistration: "",
    capacity: 5,
  });

  const handleAddVehicle = async () => {
    try {
      await axios.post(
        "http://localhost:5001/vehicle/add",
        { ...vehicle },
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );

      navigate(-1);

      alert("Vote nouveau véhicule a bien été ajouté !");
    } catch (error) {
      setError(error.response?.data?.error || "Une erreur est survenue");
    }
  };

  const handleVehicleChange = (event) => {
    const { name, value } = event.target;
    setVehicle({ ...vehicle, [name]: value });
  };

  return (
    <div className="add-vehicle-container">
      {error && (
        <Stack sx={{ width: "100%" }} spacing={2}>
          <Alert severity="error"> {error}</Alert>
        </Stack>
      )}
      <form>
        <div class="form-row">
          <div class="form-group">
            <label className="form-label" htmlFor="brand">
              Marque :
            </label>
            <select
              className="form-control"
              id="brand"
              name="brand"
              value={vehicle.brand}
              onChange={handleVehicleChange}
              required
            >
              <option value="">Sélectionnez une marque</option>
              <option value="Bmw">Bmw</option>
              <option value="Audi">Audi</option>
              <option value="Mercedes">Mercedes</option>
              <option value="Toyota">Toyota</option>
              <option value="Honda">Honda</option>
              <option value="Ford">Ford</option>
              <option value="Chevrolet">Chevrolet</option>
              <option value="Nissan">Nissan</option>
              <option value="Volkswagen">Volkswagen</option>
            </select>
          </div>

          <div class="form-group">
            <label className="form-label" htmlFor="model">
              Modèle :
            </label>
            {/* <select
              className="form-control"
              id="model"
              name="model"
              value={vehicle.model}
              onChange={handleVehicleChange}
              required
            >
              <option value="">Sélectionnez un modèle</option>
              <option value="X6">X6</option>
              <option value="Q8">Q8</option>
            </select> */}
            <input
              className="form-control"
              id="model"
              name="model"
              value={vehicle.model}
              onChange={handleVehicleChange}
              required
            />
          </div>
        </div>

        <div class="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="type">
              Type :
            </label>
            <select
              className="form-control"
              id="type"
              name="type"
              value={vehicle.type}
              onChange={handleVehicleChange}
              required
            >
              <option value="">Sélectionnez un type</option>
              <option value="SUV">SUV</option>
              <option value="Coupé">Coupé</option>
              <option value="Cabriolet">Cabriolet</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Break">Break</option>
              <option value="Monospace">Monospace</option>
              <option value="Pickup">Pickup</option>
              <option value="Roadster">Roadster</option>
            </select>
          </div>

          <div class="form-group">
            <label className="form-label" htmlFor="color">
              Couleur :
            </label>
            <select
              className="form-control"
              id="color"
              name="color"
              value={vehicle.color}
              onChange={handleVehicleChange}
              required
            >
              <option value="">Sélectionnez une couleur</option>
              <option value="Noir">Noir</option>
              <option value="Blanc">Blanc</option>
              <option value="Rouge">Rouge</option>
              <option value="Bleu">Bleu</option>
              <option value="Gris">Gris</option>
              <option value="Vert">Vert</option>
              <option value="Jaune">Jaune</option>
              <option value="Argent">Argent</option>
              <option value="Marron">Marron</option>{" "}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="numberPlate">
              Plaque d'immatriculation :
            </label>
            <input
              type="text"
              className="form-control"
              id="numberPlate"
              name="numberPlate"
              value={vehicle.numberPlate}
              onChange={handleVehicleChange}
              required
            />
          </div>
          <div class="form-group">
            <label className="form-label" htmlFor="YearOfRegistration">
              Année d'immatriculation :
            </label>
            <select
              className="form-control"
              id="YearOfRegistration"
              name="YearOfRegistration"
              value={vehicle.YearOfRegistration}
              onChange={handleVehicleChange}
              required
            >
              <option value="">Sélectionnez une année</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019</option>
              <option value="2018">2018</option>
              <option value="2017">2017</option>
              <option value="2016">2016</option>{" "}
            </select>
          </div>
        </div>

        <div class="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="capacity">
              Nombre de places :
            </label>
            <input
              type="number"
              className="form-control"
              id="capacity"
              name="capacity"
              value={vehicle.capacity}
              onChange={handleVehicleChange}
              required
            />
          </div>
          <div className="form-group"> </div>
        </div>

        <div class="form-row">
          <div className="form-group">
            <button type="button" onClick={handleAddVehicle}>
              Ajouter véhicule
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
