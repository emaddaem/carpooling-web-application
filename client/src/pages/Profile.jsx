import "../styles/Profile.css";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

import { format } from "date-fns";
import dayjs from "dayjs";


import default_male_avatar from "../assets/images/default-male-avatar.png";
import default_female_avatar from "../assets/images/default-female-avatar.png";

import {
  Box,
  Button,
  MenuItem,
  Select,
  Typography,
  useTheme,
} from "@mui/material";
import {
  CalendarMonthOutlined,
  CameraAltOutlined,
  DateRangeOutlined,
  EmailOutlined,
  FemaleOutlined,
  FileUploadOutlined,
  MaleOutlined,
  NatOutlined,
  PhoneOutlined,
} from "@mui/icons-material";

export const Profile = () => {
  const navigate = useNavigate();

  const [passengerInfo, setPassengerInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cookies] = useCookies(["access_token"]);

  useEffect(() => {
    const fetchPassengerInfo = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/passenger/get-passenger-info",
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );

        if (response.status === 200) {
          setPassengerInfo(response.data.results[0]);
        } else {
          throw new Error("Failed to fetch passenger info");
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPassengerInfo();
  }, [cookies.access_token]);

  const [vehicles, setVehicles] = useState([]);

  // Fetch vehicles if DriverId is present
  useEffect(() => {
    const fetchVehicles = async (driverId) => {
      try {
        const response = await axios.get(
          `http://localhost:5001/vehicle/get/${passengerInfo.DriverId}`,
          {
            headers: { authorization: `Bearer ${cookies.access_token}` },
          }
        );

        if (response.status === 200) {
          setVehicles(response.data.results);
        } else {
          throw new Error("Failed to fetch vehicles");
        }
      } catch (error) {
        setError(error.message);
      }
    };

    if (passengerInfo && passengerInfo.DriverId) {
      fetchVehicles(passengerInfo.DriverId);
    }
  }, [passengerInfo, cookies.access_token]);

  const theme = useTheme();
  const [confirmedData, setConfirmedData] = useState({});
  const [file, setFile] = useState(null);
  const [user, setUser] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    PhoneNumber: "",
    CIN: "",
    BirthOfDate: "",
    Nationality: "",
    Sexe: "",
  });
  const [confirm, setConfirm] = useState(false);
  const InputColor = theme.palette.mode === "dark" ? "#4a4a4c" : "darkcyan";
  const LabelStyles = { color: "#2b3684" };
  const InputStyles = {
    borderRadius: "5px",
    border: `1px solid ${InputColor}`,
    color: "#2b3684",
    paddingInline: "15px",
  };
  const BoxInputsStyles = {
    width: "100%",
    display: "grid",
    gridTemplateRows: "auto 1fr",
    gap: "5px",
  };
  const buttonStyle = {
    width: "168px",
    height: "48px",
    color: "#2b3684",
    border: `1px solid ${InputColor}`,
  };
  const IconUpload = {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    width: "22px",
    height: "22px",
    color: "#2b3684",
    zIndex: 1,
  };
  const handleConfirm = async () => {
    let cpt = 0;
    if (user.FirstName !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        FirstName: user.FirstName,
      }));
      cpt++;
    }
    if (user.LastName !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        LastName: user.LastName,
      }));
      cpt++;
    }
    if (user.Email !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        Email: user.Email,
      }));
      cpt++;
    }
    if (user.PhoneNumber !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        PhoneNumber: user.PhoneNumber,
      }));
      cpt++;
    }
    if (user.CIN !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        CIN: user.CIN,
      }));
      cpt++;
    }
    if (user.Nationality !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        Nationality: user.Nationality,
      }));
      cpt++;
    }
    if (user.Sexe !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        Sexe: user.Sexe,
      }));
      cpt++;
    }
    if (user.BirthOfDate !== "") {
      setConfirmedData((prevConfirmedData) => ({
        ...prevConfirmedData,
        BirthOfDate: user.BirthOfDate,
      }));
      cpt++;
    }
    if (cpt > 0) setConfirm(true);
  };
  const handleSubmit = async () => {
    // if (confirm) {
    //   const response = await setUpuser({ data: confirmedData, token });
    //   refetch();
    //   if (response) setConfirm(false);
    // }
  };
  const handleUpdateProfil = async () => {
    const formData = new FormData();
    formData.append("profil", file);
    // try {
    //   await setUpuserProfil({ file: formData, oldFile: passengerInfo?.Avatar, token });
    //   setFile(null);
    //   refetch();
    // } catch (error) {
    //   console.error("Error uploading file: ", error);
    // }
  };

  const handleAddNewVehicule = () => {
    navigate("/add-vehicle");
  };

  const handleUpdateVehicle = async (vehicle) => {
    navigate(`/update-vehicle`, { state: vehicle });
  };


  console.log(passengerInfo)
  return (
    <Box flexGrow={1} p="0 48px">
      <Box
        mt="20px"
        height="calc(97vh - 98px)"
        display="grid"
        gridTemplateColumns="32%1fr"
        gap="15px"
      >
        <Box
          p="20px 35px 20px 35px"
          display="grid"
          gridTemplateRows="40% 68px 1fr"
          sx={{ borderRadius: "10px", background: "dark" }}
        >
          {/* {!inLoading && ( */}
          <>
            <Box display="flex" flexDirection="column" alignItems="center">
              <Box sx={{ position: "relative" }}>
                <Box
                  component="img"
                  // src={`${process.env.REACT_APP_BASE_URL}avatar/${passengerInfo?.Avatar}`}
                  src={
                    passengerInfo?.Avatar
                      ? passengerInfo?.Avatar
                      : passengerInfo?.Sexe === "Femme"
                      ? default_female_avatar
                      : default_male_avatar
                  }
                  width="158px"
                  height="158px"
                  mb="12px"
                  sx={{ borderRadius: "50%", objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: "calc(50% - 40px)",
                    right: "calc(50% - 60px)",
                    width: "38px",
                    height: "38px",
                    overflow: "hidden",
                    background: "dark",
                    borderRadius: "50%",
                    transform: "translate(50%, 50%)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "4px",
                  }}
                >
                  {!file ? (
                    <>
                      <input
                        type="file"
                        name=""
                        id=""
                        // accept=''
                        style={{
                          width: "100%",
                          height: "100%",
                          opacity: "0",
                          zIndex: 2,
                        }}
                        onChange={(e) => setFile(e.target.files[0])}
                      />
                      <CameraAltOutlined
                        className="stk_w"
                        sx={{ ...IconUpload, stroke: "dark" }}
                      />
                    </>
                  ) : (
                    <button type="button" onClick={handleUpdateProfil}>
                      <FileUploadOutlined
                        className="stk_w"
                        sx={{ ...IconUpload, stroke: "dark" }}
                      />
                    </button>
                  )}
                </Box>
              </Box>
              <Typography variant="h5" mb="5px">
                {passengerInfo?.LastName} {passengerInfo?.FirstName}
              </Typography>
              <Typography variant="h6" fontSize="13px">
                {passengerInfo?.CIN}
              </Typography>
            </Box>
            <Box display="flex" alignItems="center">
              <Box
                width="100%"
                height="1px"
                sx={{
                  background:
                    theme.palette.mode === "dark"
                      ? "#fdfdfd40"
                      : theme.palette.primary.main,
                }}
              ></Box>
            </Box>
            <Box display="grid" gridTemplateRows="repeat(auto-fit, 48px)">
              <Box display="flex" gap="10px">
                <EmailOutlined className="stk_w" sx={{ stroke: "dark" }} />
                {passengerInfo?.Email}
              </Box>
              <Box display="flex" gap="10px">
                <PhoneOutlined className="stk_w" sx={{ stroke: "dark" }} />
                {passengerInfo?.PhoneNumber}
              </Box>
              <Box display="flex" gap="10px">
                <DateRangeOutlined className="stk_w" sx={{ stroke: "dark" }} />
                {passengerInfo?.BirthOfDate &&
                  format(new Date(passengerInfo?.BirthOfDate), "dd MMMM yyyy")}
              </Box>
              <Box display="flex" gap="10px">
                {passengerInfo?.Sexe === "Homme" ? (
                  <MaleOutlined className="stk_w" sx={{ stroke: "dark" }} />
                ) : (
                  <FemaleOutlined className="stk_w" sx={{ stroke: "dark" }} />
                )}
                {passengerInfo?.Sexe}
              </Box>
              <Box display="flex" gap="10px">
                <NatOutlined className="stk_w" sx={{ stroke: "dark" }} />
                {passengerInfo?.Nationality}
              </Box>
            </Box>
          </>
          {/* )} */}
        </Box>
        <Box
          p="0px 35px 15px 35px"
          display="grid"
          gridTemplateRows="18% 67% 15%"
          sx={{ borderRadius: "10px", background: "dark" }}
        >
          <Typography
            variant="h4"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            Paramètres
          </Typography>
          <Box
            width="100%"
            height="100%"
            display="grid"
            gridTemplateColumns="repeat(2, calc(50% - 10px))"
            gridTemplateRows="repeat(4, calc(25% - 10px))"
            gap="10px 20px"
          >
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Prénom</label>
              <input
                type="text"
                style={InputStyles}
                placeholder="Prénom"
                onChange={(e) => {
                  setConfirm(false);
                  setUser((prevuser) => ({
                    ...prevuser,
                    FirstName: e.target.value,
                  }));
                }}
              />
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Nom</label>
              <input
                type="text"
                style={InputStyles}
                placeholder="Nom"
                onChange={(e) => {
                  setConfirm(false);
                  setUser((prevuser) => ({
                    ...prevuser,
                    LastName: e.target.value,
                  }));
                }}
              />
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Email</label>
              <input
                type="email"
                style={InputStyles}
                placeholder="Email"
                onChange={(e) => {
                  setConfirm(false);
                  setUser((prevuser) => ({
                    ...prevuser,
                    Email: e.target.value,
                  }));
                }}
              />
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Numéro de téléphone</label>
              <input
                type="phone"
                style={InputStyles}
                placeholder="Numéro de téléphone"
                onChange={(e) => {
                  setConfirm(false);
                  setUser((prevuser) => ({
                    ...prevuser,
                    PhoneNumber: e.target.value,
                  }));
                }}
              />
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>CIN</label>
              <input
                type="text"
                style={InputStyles}
                placeholder="CIN"
                onChange={(e) => {
                  setConfirm(false);
                  setUser((prevuser) => ({
                    ...prevuser,
                    CIN: e.target.value,
                  }));
                }}
              />
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Nationalité</label>
              <input
                type="text"
                style={InputStyles}
                placeholder="Nationalité"
                onChange={(e) => {
                  setConfirm(false);
                  setUser((prevuser) => ({
                    ...prevuser,
                    Nationality: e.target.value,
                  }));
                }}
              />
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Date de naissance</label>
              <Box position="relative">
                <input
                  type="date"
                  style={{ ...InputStyles, width: "100%", height: "100%" }}
                  placeholder="Date de naissance"
                  onChange={(e) => {
                    setConfirm(false);
                    setUser((prevuser) => ({
                      ...prevuser,
                      BirthOfDate: e.target.value,
                    }));
                  }}
                />
                <CalendarMonthOutlined
                  className="stk_w"
                  sx={{
                    stroke: "dark",
                    position: "absolute",
                    right: "15px",
                    bottom: "50%",
                    transform: "translateY(50%)",
                  }}
                />
              </Box>
            </Box>
            <Box sx={BoxInputsStyles}>
              <label style={LabelStyles}>Sexe</label>
              <Select
                onChange={(e) =>
                  setUser((prevuser) => ({
                    ...prevuser,
                    Sexe: e.target.value,
                  }))
                }
                sx={{
                  // dark mode
                  "& .css-v3zyv7-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select":
                    {
                      border: `1px solid #aeadad14`,
                    }, // light mode
                  "& .css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select":
                    {
                      border: `1px solid black`,
                    },
                  "& .css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input":
                    {
                      padding: 0,
                      height: "100%",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      pl: "20px",
                    },
                }}
              >
                <MenuItem value="Homme">Homme</MenuItem>
                <MenuItem value="Femme">Femme</MenuItem>
              </Select>
            </Box>
          </Box>
          <Box display="flex" alignItems="center">
            {!confirm ? (
              <Button sx={{ ...buttonStyle }} onClick={handleConfirm}>
                Confirmer
              </Button>
            ) : (
              <Button sx={{ ...buttonStyle }} onClick={handleSubmit}>
                Mettre à jour
              </Button>
            )}
          </Box>
        </Box>
      </Box>

      <Box>
        {passengerInfo?.DriverId && (
          <div className="vehicle-info-container">
            <h1>Mes véhicules</h1>
            <button
              className="add-vehicle-button"
              onClick={handleAddNewVehicule}
            >
              Ajouter un véhicule
            </button>
            {vehicles.length > 0 ? (
              <ul className="vehicles-list">
                {vehicles.map((vehicle) => (
                  <li key={vehicle.id} className="vehicle-item">
                    <div className="vehicle-details">
                      <h3>
                        {vehicle.Brand} {vehicle.Model}
                      </h3>
                      <p>Type: {vehicle.Type}</p>
                      <p>Couleur: {vehicle.Color}</p>
                      <p>Numéro d'immatriculation: {vehicle.numberPlate}</p>
                      <p>
                        Année d'immatriculation: {vehicle.YearOfRegistration}
                      </p>
                      <p>Capacité: {vehicle.Capacity}</p>
                    </div>
                    <button
                      className="update-vehicle-button"
                      onClick={() => handleUpdateVehicle(vehicle)}
                    >
                      Modifier les informations
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Vous n'avez pas encore ajouté un véhicule.</p>
            )}
          </div>
        )}
      </Box>
    </Box>
  );
};
