import axios from "axios";
import "../../styles/signup.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";
import Stack from "@mui/material/Stack";

export const Signup = () => {
  const nationalities = [
    "Marocain",
    "Français",
    "Américain",
    "Chinois",
    "Indien",
    "Brésilien",
    "Russe",
    "Japonais",
    "Allemand",
    "Nigérian",
    "Mexicain",
  ];

  const [passenger, setPassenger] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Password: "",
    PhoneNumber: "",
    Avatar: "",
    CIN: "",
    Sexe: "",
    Nationality: "",
    BirthOfDate: "",
  });

  const handleChange = (event) => {
    setPassenger({ ...passenger, [event.target.name]: event.target.value });
  };

  const navigate = useNavigate();

  const [error, setError] = useState(null); // Add state for error message

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await axios.post("http://localhost:5001/user/signup", passenger);

      // alert("Votre compte a été créé. Connectez vous !");

      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.error || "Une erreur est survenue"); // Extract error message from response if available
    }
  };

  return (
    // <div>
    //   <h1>Signup</h1>
    //   <form id="signup-form">
    //     <div class="signup-form-group">
    //       <label for="firstName">First Name</label>
    //       <input type="text" id="firstName" name="firstName" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="lastName">Last Name</label>
    //       <input type="text" id="lastName" name="lastName" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="email">Email</label>
    //       <input type="email" id="email" name="email" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="password">Password</label>
    //       <input type="password" id="password" name="password" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="phoneNumber">Phone Number</label>
    //       <input type="tel" id="phoneNumber" name="phoneNumber" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="avatar">Avatar (Image URL)</label>
    //       <input type="url" id="avatar" name="avatar" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="cin">CIN</label>
    //       <input type="text" id="cin" name="cin" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="sexe">Sexe</label>
    //       <select id="sexe" name="sexe" required>
    //         <option value="">Select Sexe</option>
    //         <option value="male">Male</option>
    //         <option value="female">Female</option>
    //       </select>
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="nationality">Nationality</label>
    //       <input type="text" id="nationality" name="nationality" required />
    //     </div>
    //     <div class="signup-form-group">
    //       <label for="dateOfBirth">Date of Birth</label>
    //       <input type="date" id="dateOfBirth" name="dateOfBirth" required />
    //     </div>
    //     <button type="submit">Signup</button>
    //   </form>
    // </div>

    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form">
        <h1>Créez votre compte gratuitement</h1>
        <div className="signup-form-group">
          <label htmlFor="firstName">Prénom</label>
          <input
            type="text"
            id="firstName"
            name="FirstName"
            value={passenger.FirstName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="signup-form-group">
          <label htmlFor="lastName">Nom</label>
          <input
            type="text"
            id="lastName"
            name="LastName"
            value={passenger.LastName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="signup-form-group">
          <label htmlFor="email">Adresse email</label>
          <input
            type="email"
            id="email"
            name="Email"
            value={passenger.Email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="signup-form-group">
          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            id="password"
            name="Password"
            value={passenger.Password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="signup-form-group">
          <label htmlFor="phoneNumber">Numéro de téléhpne</label>
          <input
            type="tel"
            id="phoneNumber"
            name="PhoneNumber"
            value={passenger.PhoneNumber}
            onChange={handleChange}
            required
          />
        </div>
        {/* <div className="signup-form-group">
          <label htmlFor="avatar">Photo de profile (Image URL)</label>
          <input
            type="text"
            id="avatar"
            name="Avatar"
            value={passenger.Avatar}
            onChange={handleChange}
            required
          />
        </div> */}
        <div className="signup-form-group">
          <label htmlFor="cin">CIN</label>
          <input
            type="text"
            id="cin"
            name="CIN"
            value={passenger.CIN}
            onChange={handleChange}
            required
          />
        </div>
        <div className="signup-form-group">
          <label htmlFor="sexe">Sexe</label>
          <select
            id="sexe"
            name="Sexe"
            value={passenger.Sexe}
            onChange={handleChange}
            required
          >
            <option value=""></option>
            <option value="Homme">Homme</option>
            <option value="Femme">Femme</option>
          </select>
        </div>

        <div className="signup-form-group">
          <label htmlFor="nationality">Nationalité</label>
          {/* <input
            type="text"
            id="nationality"
            name="Nationality"
            value={passenger.Nationality}
            onChange={handleChange}
            required
          /> */}

          <select
            id="nationality"
            name="Nationality"
            value={passenger.Nationality}
            onChange={handleChange}
            required
          >
            <option value="">Selectionner votre nationalité</option>
            {nationalities.map((nationality) => (
              <option key={nationality} value={nationality}>
                {nationality}
              </option>
            ))}
          </select>
        </div>

        <div className="signup-form-group">
          <label htmlFor="dateOfBirth">Date de naissance</label>
          <input
            type="date"
            id="birthOfDate"
            name="BirthOfDate"
            value={passenger.BirthOfDate}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Créer un compte</button>
        {/* {error && <p className="signup-error">{error}</p>} */}
        {error && (
          <Alert className="signup-error" severity="error">
            {error}
          </Alert>
        )}
      </form>
    </div>
  );
};
