import "../../styles/login.css";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { Alert } from "@mui/material";
// import CheckIcon from "@mui/icons-material/Check";

export const Login = () => {
  const [_, setCookies] = useCookies(["access_token"]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const [error, setError] = useState(null); // Add state for error message

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const result = await axios.post("http://localhost:5001/user/login", {
        email,
        password,
      });

      setCookies("access_token", result.data.token);
      // window.localStorage.setItem("userID", result.data.userId);
      // window.localStorage.setItem("PassengerId", result.data.PassengerId);
      // window.localStorage.setItem("DriverId", result.data.DriverId);

      navigate("/");
    } catch (error) {
      // console.error(error);
      setError(error.response?.data?.error || "Une erreur est survenue"); // Extract error message from response if available
    }
  };

  return (
    <div className="login-container">
      {/* {
        <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
          Here is a gentle confirmation that your action was successful.
        </Alert>
      } */}
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-title">Se connecter</h1>
        <label htmlFor="email" className="login-label">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="login-input"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="example@email.com"
          required
        />
        <label htmlFor="password" className="login-label">
          Mot de passe
        </label>
        <input
          type="password"
          id="password"
          className="login-input"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Mot de passe"
          required
        />
        <button type="submit" className="login-button">
          Se connecter
        </button>

        <a href="#" className="login-forgot-password">
          Mot de passe oublié ?
        </a>
        {/* {error && <p className="login-error">{error}</p>} */}

        {error && (
          <Alert className="signup-error" severity="error">
            {error}
          </Alert>
        )}
      </form>
    </div>
  );
};
