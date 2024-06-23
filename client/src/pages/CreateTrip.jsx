import "../styles/createTrip.css";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

import { LoadingPage } from "../components/LoadingPage";
import { CitiesAndTimes } from "../components/create-trip-form/CitiesAndTimes";
import { VehicleAndPrice } from "../components/create-trip-form/VehicleAndPrice";
import { AdditionalInfo } from "../components/create-trip-form/AdditionalInfo";

import dayjs from "dayjs";

import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepButton from "@mui/material/StepButton";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

import { Check, DownloadSimple, UploadSimple } from "phosphor-react";

export const CreateTrip = () => {
  const [cookies, _] = useCookies(["access_token"]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [DriverId, setDriverId] = useState(null);

  // Vérifier si l'utilisateur est un conducteur ou un simple passager
  useEffect(() => {
    const getDriverId = async () => {
      try {
        const response = await axios.get("http://localhost:5001/driver/getId", {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        });

        setDriverId(response.data);

        setTimeout(() => {
          response.data == null && navigate("/become-driver");
          setIsLoading(false); // Set loading to false after data is fetched
        }, 300);
      } catch (error) {
        console.error(error);
      }
    };

    getDriverId();
  }, []);

  const [vehicleName, setVehicleName] = useState("");

  const [DepartureDate, setDepartureDate] = useState(dayjs(new Date()));
  const [ArrivalDate, setArrivalDate] = useState(dayjs(new Date()));
  const [trip, setTrip] = useState({
    DepartureCity: "",
    CityToArrive: "",
    DepartureDate: DepartureDate.format("DD-MM-YYYY HH:mm"),
    ArrivalDate: ArrivalDate.format("DD-MM-YYYY HH:mm"),
    NumberOfPlaces: 1,
    Price: 0,
    Description: "",
    Status: "En attente",
    VehicleId: 0,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTrip({ ...trip, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.post(
        "http://localhost:5001/trip/add",
        { ...trip },
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );

      alert("Votre trajet a bien été créé !");
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.error || "Une erreur est survenue");
    }
  };

  // Multi-step form elements
  const steps = ["Etape 1", "Etape 2", "Etape 3"];

  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  const totalSteps = () => {
    return steps.length;
  };
  const completedSteps = () => {
    return Object.keys(completed).length;
  };
  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };
  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };
  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has been completed
          steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    setError(null);
    const newCompleted = completed;
    newCompleted[activeStep] = true;
    setCompleted(newCompleted);
    handleNext();
  };

  const handleCompleteCheck = () => {
    if (activeStep == 0) {
      trip.DepartureCity == "" ||
      trip.CityToArrive == "" ||
      trip.DepartureDate == "" ||
      trip.ArrivalDate == ""
        ? setError("Veuillez remplir tous les champs ")
        : handleComplete();
    } else if (activeStep == 1) {
      trip.NumberOfPlaces == 0 || trip.Price == "" || trip.VehicleId == 0
        ? setError("Veuillez remplir tous les champs ")
        : handleComplete();
    } else if (activeStep == 2) {
      trip.Description == ""
        ? setError("Veuillez remplir tous les champs ")
        : handleComplete();
    }
  };
  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const handleSaveTrip = () => {
    handleCompleteCheck();
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <CitiesAndTimes
            trip={trip}
            handleChange={handleChange}
            DepartureDate={DepartureDate}
            ArrivalDate={ArrivalDate}
            setDepartureDate={setDepartureDate}
            setArrivalDate={setArrivalDate}
            setTrip={setTrip}
          />
        );

      case 1:
        return (
          <VehicleAndPrice
            trip={trip}
            handleChange={handleChange}
            setVehicleName={setVehicleName}
            DriverId={DriverId}
          />
        );

      case 2:
        return <AdditionalInfo trip={trip} handleChange={handleChange} />;

      default:
        return null;
    }
  };

  return (
    <>
      {isLoading ? (
        <LoadingPage />
      ) : (
        <div className="createTrip-container">
          <h1>Créez votre trajet en quelques étapes</h1>

          {error && (
            <Stack sx={{ width: "100%" }} spacing={2}>
              <Alert severity="error"> {error}</Alert>
            </Stack>
          )}

          <div className="createTrip-multi-step-box-container">
            <Box className="createTrip-multi-step-box" sx={{ width: "100%" }}>
              <Stepper nonLinear activeStep={activeStep}>
                {steps.map((label, index) => (
                  <Step key={label} completed={completed[index]}>
                    <StepButton
                      style={
                        {
                          // padding: "6px 16px",
                        }
                      }
                      color="inherit"
                      onClick={handleStep(index)}
                    >
                      {/* {label} */}
                    </StepButton>
                  </Step>
                ))}
              </Stepper>

              <div className="createTrip-multi-step-fragment">
                {allStepsCompleted() ? (
                  <React.Fragment>
                    <Box sx={{ mt: 2, mb: 1, py: 1 }}>
                      <div className="createTrip-multi-step-form">
                        {/* <Typography sx={{ mt: 2, mb: 1 }}> */}
                        <h2>
                          Vérifiez vos informations avant de créer votre trajet
                          !
                        </h2>
                        {/* </Typography> */}

                        <div className="trip-preview">
                          <div className="preview-item">
                            <label>Ville de départ :</label>
                            <span>{trip.DepartureCity}</span>
                          </div>
                          <div className="preview-item">
                            <label>Ville d'arrivée :</label>
                            <span>{trip.CityToArrive}</span>
                          </div>
                          <div className="preview-item">
                            <label>Date de départ :</label>
                            <span>{trip.DepartureDate}</span>
                          </div>
                          <div className="preview-item">
                            <label>Date d'arrivée :</label>
                            <span>{trip.ArrivalDate}</span>
                          </div>
                          <div className="preview-item">
                            <label>Nombre de places :</label>
                            <span>{trip.NumberOfPlaces}</span>
                          </div>
                          <div className="preview-item">
                            <label>Prix :</label>
                            <span>{trip.Price} MAD</span>
                          </div>
                          <div className="preview-item">
                            <label>Description :</label>
                            <span>{trip.Description}</span>
                          </div>
                          <div className="preview-item">
                            <label>Véhicule :</label>
                            <span>{vehicleName}</span>
                          </div>
                        </div>
                      </div>
                    </Box>

                    <Box
                      className="createTrip-box-buttons"
                      sx={{ display: "flex", flexDirection: "row" }}
                    >
                      <Button
                        style={{ fontSize: "12px" }}
                        onClick={handleReset}
                      >
                        Réinitialiser
                      </Button>

                      <Box sx={{ flex: "1 1 auto" }} />

                      <Button
                        style={{
                          fontSize: "12px",
                          display: "flex",
                          backgroundColor: "#5EAB62",
                          color: "#fff",
                        }}
                        onClick={handleSubmit}
                      >
                        <UploadSimple size={24} /> &nbsp;Publier mon trajet
                      </Button>
                    </Box>
                  </React.Fragment>
                ) : (
                  <React.Fragment>
                    {/* <Typography sx={{ mt: 2, mb: 1, py: 1 }}> */}
                    <Box sx={{ mt: 2, mb: 1, py: 1 }}>
                      <div className="createTrip-multi-step-form">
                        <form>
                          {/* Rendering content based on the active step */}
                          {renderStepContent()}
                        </form>
                      </div>
                    </Box>
                    {/* </Typography> */}

                    <Box
                      className="createTrip-box-buttons"
                      sx={{ display: "flex", flexDirection: "row" }}
                    >
                      <Button
                        style={{ fontSize: "12px" }}
                        color="inherit"
                        disabled={activeStep === 0}
                        onClick={handleBack}
                        sx={{ mr: 1 }}
                      >
                        Retourner
                      </Button>

                      <Box sx={{ flex: "1 1 auto" }} />

                      <Button
                        style={{ fontSize: "12px" }}
                        onClick={handleNext}
                        sx={{ mr: 1 }}
                      >
                        Continuer
                      </Button>

                      {
                        activeStep !== steps.length &&
                          (completed[activeStep] ? (
                            <Typography
                              variant="caption"
                              sx={{ display: "inline-block" }}
                            >
                              <Stack sx={{ width: "100%" }} spacing={2}>
                                <Alert severity="success">
                                  Etape complétée
                                </Alert>
                              </Stack>
                              {/* Cette étape a été complétée */}
                            </Typography>
                          ) : // <Button onClick={handleCompleteCheck}>
                          //   {completedSteps() === totalSteps() - 1
                          //     ? "Finish"
                          //     : "Complete Step"}
                          // </Button>
                          // <div>{
                          completedSteps() === totalSteps() - 1 ? (
                            <Button
                              style={{
                                border: "1px solid #5E79F6",
                                fontSize: "12px",
                                display: "flex",
                              }}
                              onClick={handleSaveTrip}
                            >
                              <DownloadSimple size={26} /> &nbsp;Enregistrer
                            </Button>
                          ) : (
                            <Button
                              style={{
                                fontSize: "12px",
                                display: "flex",
                                backgroundColor: "#5EAB62",
                                color: "#fff",
                              }}
                              onClick={handleCompleteCheck}
                            >
                              <Check size={26} /> &nbsp;J'ai complété cette
                              étape
                            </Button>
                          ))
                        // }</div>
                      }
                    </Box>
                  </React.Fragment>
                )}
              </div>
            </Box>

            {/* <button type="submit">Create Trip</button> */}
          </div>
        </div>
      )}
    </>
  );
};
