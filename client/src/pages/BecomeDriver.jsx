import "../styles/BecomeDriver.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepButton from "@mui/material/StepButton";
import Button from "@mui/material/Button";
import { useCookies } from "react-cookie";

import { Alert, Grid, Typography } from "@mui/material";
import { MultiSelectAll } from "../components/MultiSelectAll";
import { DownloadSimple, Stack } from "phosphor-react";
import { LoadingPage } from "../components/LoadingPage";

export const BecomeDriver = () => {
  const navigate = useNavigate();
  const [cookies, _] = useCookies(["access_token"]);
  const [error, setError] = useState(null); // Add state for error message

  // const [DriverId, setDriverId] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getDriverId = async () => {
      try {
        const response = await axios.get("http://localhost:5001/driver/getId", {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        });

        // response.data !== null && navigate("/create-trip");

        // setDriverId(response.data);

        setTimeout(() => {
          setIsLoading(false);
          response.data !== null && navigate("/create-trip");
        }, 300);
      } catch (error) {
        console.error(error);
      }
      // finally {
      //   setIsLoading(false); // Move state update outside the try-catch block
      // }
    };

    getDriverId();
  }, []);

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
  // const handleBack = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep - 1);
  // };
  // const handleStep = (step) => () => {
  //   setActiveStep(step);
  // };
  const handleComplete = () => {
    const newCompleted = completed;
    newCompleted[activeStep] = true;
    setCompleted(newCompleted);
    handleNext();
  };
  // const handleReset = () => {
  //   setActiveStep(0);
  //   setCompleted({});
  // };

  //   const renderStepContent = () => {
  //     switch (activeStep) {
  //       case 0:
  //         return <CitiesAndTimes />;
  //       case 1:
  //         return <VehiculeAndPrice />;

  //       case 2:
  //         return <AdditionalInfo />;

  //       default:
  //         return null;
  //     }
  //   };

  const [driver, setDriver] = useState({
    Languages: "",
  });

  const [vehicle, setVehicle] = useState({
    brand: "",
    model: "",
    type: "",
    color: "",
    numberPlate: "",
    YearOfRegistration: "",
    capacity: 5,
  });

  const handleVehicleChange = (event) => {
    const { name, value } = event.target;
    setVehicle({ ...vehicle, [name]: value });
  };

  // console.log(vehicle);

  const handleBecomeDriver = async () => {
    // try {
    //   await axios.post(
    //     "http://localhost:5001/driver/add",
    //     { ...driver },
    //     {
    //       headers: { authorization: `Bearer ${cookies.access_token}` },
    //     }
    //   );

    //   //   alert("Vous avez passer à un cmpte conducteur !");
    // } catch (error) {
    //   // console.error(error);
    //   setError(error.response?.data?.error || "Une erreur est survenue");
    // }
    handleComplete();
    handleNext();
  };

  const handleCreateFirstTrip = () => {
    // handleComplete();
    navigate("/create-trip");
  };

  // const handleAddVehicle = () => {
  //   handleComplete();
  // };

  const handleAddVehicle = async () => {
    try {
      await axios.post(
        "http://localhost:5001/driver/add",
        { ...driver },
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );

      //   alert("Vous avez passer à un cmpte conducteur !");
    } catch (error) {
      // console.error(error);
      setError(error.response?.data?.error || "Une erreur est survenue");
    }

    try {
      await axios.post(
        "http://localhost:5001/vehicle/add",
        { ...vehicle },
        {
          headers: { authorization: `Bearer ${cookies.access_token}` },
        }
      );

      //   alert("Vous avez passer à un cmpte conducteur !");
    } catch (error) {
      // console.error(error);
      setError(error.response?.data?.error || "Une erreur est survenue");
    }

    handleComplete();
  };

  const handleContinue = () => {
    handleComplete();
    handleNext();
  };

  /* Multi select elements */
  const initialValue = [{ label: "Arabe", value: "3" }];

  const departmentNames = [
    { label: "Anglais", value: "1" },
    { label: "Français", value: "2" },
    { label: "Arabe", value: "3" },
    { label: "Espagnol", value: "4" },
    { label: "Mandarin", value: "5" },
    { label: "Portugais", value: "6" },
    { label: "Hindi", value: "7" },
    { label: "Russe", value: "8" },
    { label: "Indonésien", value: "9" },
    { label: "Bengali", value: "10" },
  ];

  const handleSelectionChange = (result) => {
    const valueToSave = result.map((item) => item.label).join(", ");
    setDriver({
      ...driver,
      Languages: valueToSave,
    });
  };

  return (
    <>
      {isLoading ? (
        <LoadingPage />
      ) : (
        //     <>
        //     {
        //     DriverId !== null ?
        //     navigate("/create-trip")
        //     :
        <div className="become-driver-container">
          {/* <h1>Créez vos trajets en quelques étapes</h1> */}

          {error && (
            <Stack sx={{ width: "100%" }} spacing={2}>
              <Alert severity="error"> {error}</Alert>
            </Stack>
          )}

          <div className="multi-step-box-container">
            <Box className="multi-step-box" sx={{ width: "100%" }}>
              <Stepper nonLinear activeStep={activeStep}>
                {steps.map((label, index) => (
                  <Step key={label} completed={completed[index]}>
                    {/* <StepButton color="inherit" onClick={handleStep(index)}> */}
                    {/* <StepButton color="inherit">{label}</StepButton> */}
                    <StepButton color="inherit"></StepButton>
                  </Step>
                ))}
              </Stepper>

              <div className="multi-step-fragment">
                {allStepsCompleted() ? (
                  // <React.Fragment>
                  //   <Typography sx={{ mt: 2, mb: 1 }}>
                  //     All steps completed - you&apos;re finished
                  //   </Typography>

                  //   <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                  //     <Box sx={{ flex: "1 1 auto" }} />

                  //     <Button onClick={handleReset}>Reset</Button>
                  //   </Box>
                  // </React.Fragment>
                  <React.Fragment>
                    <div className="multi-step-form">
                      {/* <Typography sx={{ mt: 2, mb: 1 }}> */}
                      <h2>Vous pouvez désormais créer des trajets</h2>
                      {/* </Typography> */}

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "center",
                          pt: 2,
                        }}
                      >
                        <Button
                          className="back-to-home-button"
                          onClick={handleCreateFirstTrip}
                        >
                          Créer mon premier trajet
                        </Button>
                      </Box>
                    </div>
                  </React.Fragment>
                ) : (
                  <React.Fragment>
                    {/* <Typography sx={{ mt: 2, mb: 1, py: 1 }}> */}
                    <Box sx={{ mt: 2, mb: 1, py: 1 }}>
                      {/* {renderStepContent()} */}
                      <div className="multi-step-form">
                        {activeStep === 0 ? (
                          <div className="become-driver-comfirmation">
                            {/* Cofirmation for becoming a driver */}
                            <h2>Vous allez passer à compte conducteur</h2>

                            <h3>
                              Cliquez sur le boutton continuer pour préparer
                              cotre compte.
                            </h3>
                          </div>
                        ) : activeStep === 1 ? (
                          <div className="become-driver-form">
                            {/* fill driver information */}
                            <form>
                              <Grid
                                container
                                flexDirection="column"
                                alignItems="center"
                              >
                                <h2>Quelles langues vous connaissez parler</h2>

                                <Grid item xs={12} sx={{ p: 2 }}>
                                  <MultiSelectAll
                                    sx={{ maxheight: "700px" }}
                                    items={departmentNames}
                                    selectAllLabel="Select All"
                                    value={initialValue}
                                    onChange={handleSelectionChange}
                                  />
                                </Grid>
                              </Grid>
                            </form>
                          </div>
                        ) : (
                          <Box sx={{ mt: 2, mb: 1, py: 1 }}>
                            {/* <div className="multi-step-form">
                          <form>
                            <div class="form-row">
                              <div class="form-group">
                                <label className="form-label" htmlFor="brand">
                                  brand :
                                </label>
                                <select
                                  className="form-control"
                                  id="brand"
                                  name="brand"
                                  value="{vehicle.brand}"
                                  onChange="{handleVehicleChange}"
                                  required
                                >
                                  <option value="">
                                    Sélectionnez une brand
                                  </option>
                                  <option value="Bmw">Bmw</option>
                                  <option value="Audi">Audi</option>
                                </select>
                              </div>

                              <div class="form-group">
                                <label className="form-label" htmlFor="model">
                                  Modèle :
                                </label>
                                <select
                                  className="form-control"
                                  id="model"
                                  name="model"
                                  value="{vehicle.model}"
                                  onChange="{handleVehicleChange}"
                                  required
                                >
                                  <option value="">
                                    Sélectionnez un modèle
                                  </option>
                                  <option value="X6">X6</option>
                                  <option value="Q8">Q8</option>
                                </select>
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
                                  value="{vehicle.type}"
                                  onChange="{handleVehicleChange}"
                                  required
                                >
                                  <option value="">Sélectionnez un type</option>
                                  <option value="Berline">Berline</option>
                                  <option value="SUV">SUV</option>
                                  <option value="Monospace">Monospace</option>
                                  <option value="Autre">Autre</option>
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
                                  value="{vehicle.color}"
                                  onChange="{handleVehicleChange}"
                                  required
                                >
                                  <option value="">
                                    Sélectionnez une couleur
                                  </option>
                                  <option value="Noir">Noir</option>
                                  <option value="Blanc">Blanc</option>
                                </select>
                              </div>
                            </div>
                            <div class="form-row">
                              <div className="form-group">
                                <label
                                  className="form-label"
                                  htmlFor="numberPlate"
                                >
                                  Plaque d'immatriculation :
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  id="numberPlate"
                                  name="numberPlate"
                                  value="{vehicle.numberPlate}"
                                  onChange="{handleVehicleChange}"
                                  required
                                />
                              </div>
                              <div class="form-group">
                                <label
                                  className="form-label"
                                  htmlFor="YearOfRegistration"
                                >
                                  Année d'immatriculation :
                                </label>
                                <select
                                  className="form-control"
                                  id="YearOfRegistration"
                                  name="YearOfRegistration"
                                  value="{vehicle.YearOfRegistration}"
                                  onChange="{handleVehicleChange}"
                                  required
                                >
                                  <option value="">
                                    Sélectionnez une année
                                  </option>
                                  <option value="2024">2024</option>
                                  <option value="2023">2023</option>
                                </select>
                              </div>
                            </div>

                            <div class="form-row">
                              <div className="form-group">
                                <label
                                  className="form-label"
                                  htmlFor="capacity"
                                >
                                  Nombre de places :
                                </label>
                                <input
                                  type="number"
                                  className="form-control"
                                  id="capacity"
                                  name="capacity"
                                  value="{vehicle.capacity}"
                                  onChange="{handleVehicleChange}"
                                  required
                                />
                              </div>
                              <div className="form-group"> </div>
                            </div>
                          </form>
                        </div> */}
                            <div className="multi-step-form">
                              <form>
                                <div class="form-row">
                                  <div class="form-group">
                                    <label
                                      className="form-label"
                                      htmlFor="brand"
                                    >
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
                                      <option value="">
                                        Sélectionnez une brand
                                      </option>
                                      <option value="Bmw">Bmw</option>
                                      <option value="Audi">Audi</option>
                                      <option value="Mercedes">Mercedes</option>
                                      <option value="Toyota">Toyota</option>
                                      <option value="Honda">Honda</option>
                                      <option value="Ford">Ford</option>
                                      <option value="Chevrolet">
                                        Chevrolet
                                      </option>
                                      <option value="Nissan">Nissan</option>
                                      <option value="Volkswagen">
                                        Volkswagen
                                      </option>
                                    </select>
                                  </div>

                                  <div class="form-group">
                                    <label
                                      className="form-label"
                                      htmlFor="model"
                                    >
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
                                      <option value="">
                                        Sélectionnez un modèle
                                      </option>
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
                                    <label
                                      className="form-label"
                                      htmlFor="type"
                                    >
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
                                      <option value="">
                                        Sélectionnez un type
                                      </option>
                                      <option value="SUV">SUV</option>
                                      <option value="Coupé">Coupé</option>
                                      <option value="Cabriolet">
                                        Cabriolet
                                      </option>
                                      <option value="Hatchback">
                                        Hatchback
                                      </option>
                                      <option value="Break">Break</option>
                                      <option value="Monospace">
                                        Monospace
                                      </option>
                                      <option value="Pickup">Pickup</option>
                                      <option value="Roadster">Roadster</option>
                                    </select>
                                  </div>

                                  <div class="form-group">
                                    <label
                                      className="form-label"
                                      htmlFor="color"
                                    >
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
                                      <option value="">
                                        Sélectionnez une couleur
                                      </option>
                                      <option value="Noir">Noir</option>
                                      <option value="Blanc">Blanc</option>
                                      <option value="Rouge">Rouge</option>
                                      <option value="Bleu">Bleu</option>
                                      <option value="Gris">Gris</option>
                                      <option value="Vert">Vert</option>
                                      <option value="Jaune">Jaune</option>
                                      <option value="Argent">Argent</option>
                                      <option value="Marron">
                                        Marron
                                      </option>{" "}
                                    </select>
                                  </div>
                                </div>
                                <div class="form-row">
                                  <div className="form-group">
                                    <label
                                      className="form-label"
                                      htmlFor="numberPlate"
                                    >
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
                                    <label
                                      className="form-label"
                                      htmlFor="YearOfRegistration"
                                    >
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
                                      <option value="">
                                        Sélectionnez une année
                                      </option>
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
                                    <label
                                      className="form-label"
                                      htmlFor="capacity"
                                    >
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
                              </form>
                            </div>
                          </Box>
                        )}
                      </div>
                    </Box>
                    {/* </Typography> */}

                    <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                      {/* <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button> */}
                      <button
                        className="back-to-home-button"
                        onClick={() => {
                          navigate("/");
                        }}
                      >
                        Revenir à la page d'acceuil
                      </button>

                      <Box sx={{ flex: "1 1 auto" }} />

                      {/* <Button onClick={handleNext} sx={{ mr: 1 }}>
                  Next
                </Button> */}

                      {/* {activeStep == 0 && (
                <Button onClick={handleNext} sx={{ mr: 1 }}>
                  Continuer
                </Button>
              )} */}

                      {activeStep !== steps.length &&
                        (completed[activeStep] ? (
                          <Typography
                            variant="caption"
                            sx={{ display: "inline-block" }}
                          >
                            {/* L'étape {activeStep + 1} a été Complétée. */}
                            Cette étape a été complétée
                          </Typography>
                        ) : (
                          // <div>
                          //   {completedSteps() === totalSteps() - 1 ? (
                          //     <Button type="submit">Créer mon premier trajet</Button>
                          //   ) : (
                          //     <Button onClick={handleComplete}>Complete Step</Button>
                          //   )}
                          // </div>

                          // <div>
                          //   {completedSteps() === totalSteps() - 1 ? (
                          //     <Button onClick={handleCreateFirstTrip}>
                          //       Créer mon premier trajet
                          //     </Button>
                          //   ) : activeStep === 1 ? (
                          //     <Button onClick={handleBecomeDriver}>
                          //       Devenir drver
                          //     </Button>
                          //   ) : activeStep === 2 ? (
                          //     <Button onClick={handleComplete}>Ajouter véhicule</Button>
                          //   ) : (
                          //     <Button onClick={handleComplete}>test</Button>
                          //   )}
                          // </div>

                          // <div>
                          //   {completedSteps() === totalSteps() - 1 ? (
                          //     <Button onClick={handleCreateFirstTrip}>
                          //       Créer mon premier trajet
                          //     </Button>
                          //   ) : activeStep === 1 ? (
                          //     <Button onClick={handleBecomeDriver}>
                          //       Enregistrer
                          //     </Button>
                          //   ) : (
                          //     activeStep === 2 && (
                          //       <Button onClick={handleAddVehicle}>
                          //         Ajouter véhicule
                          //       </Button>
                          //     )
                          //   )}
                          // </div>

                          // <div>
                          //   {completedSteps() === totalSteps() - 1 ? (
                          //     <Button onClick={handleCreateFirstTrip}>
                          //       Créer mon premier trajet
                          //     </Button>
                          //   ) : activeStep === 0 ? (
                          //     <Button onClick={handleContinue}>Continuer</Button>
                          //   ) : activeStep === 1 ? (
                          //     <Button onClick={handleBecomeDriver}>
                          //       Enregistrer
                          //     </Button>
                          //   ) : (
                          //     activeStep === 2 && (
                          //       <Button onClick={handleAddVehicle}>
                          //         Ajouter véhicule
                          //       </Button>
                          //     )
                          //   )}
                          // </div>

                          <div className="box-buttons">
                            {completedSteps() !== totalSteps() - 1 &&
                            activeStep === 0 ? (
                              <Button
                                className="continue-button"
                                onClick={handleContinue}
                              >
                                Continuer
                              </Button>
                            ) : activeStep === 1 ? (
                              <Button
                                style={{
                                  border: "1px solid #5E79F6",
                                  fontSize: "12px",
                                  display: "flex",
                                }}
                                onClick={handleBecomeDriver}
                              >
                                <DownloadSimple size={26} /> &nbsp;Enregistrer
                              </Button>
                            ) : (
                              activeStep === 2 && (
                                <Button onClick={handleAddVehicle}>
                                  Ajouter véhicule
                                </Button>
                              )
                            )}
                          </div>
                        ))}
                    </Box>
                  </React.Fragment>
                )}
              </div>
            </Box>
          </div>
        </div>
        //     }
        //     </>
      )}
    </>
  );
};
