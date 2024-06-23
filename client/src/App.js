import "./styles/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Login } from "./pages/auth/Login";
import { Signup } from "./pages/auth/Signup";
import { SearchTrip } from "./pages/SearchTrip";
import { SearchFilterContextProvider } from "./context/SearchFilterContext";
import { CreateTrip } from "./pages/CreateTrip";
import { UpdateTrip } from "./pages/UpdateTrip";
import { BecomeDriver } from "./pages/BecomeDriver";
import { Test } from "./pages/test";
import { Trip } from "./pages/Trip";
import { AddVehicle } from "./pages/AddVehicle";
import { UpdateVehicle } from "./pages/UpdateVehicle";
import { BookingCheckout } from "./pages/BookingCheckout";
import { MyBookings } from "./pages/MyBookings";
import { MyTrips } from "./pages/MyTrips";
import { Profile } from "./pages/Profile";

function App() {
  return (
    <div className="App">
      <SearchFilterContextProvider>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route path="/search-trip" element={<SearchTrip />} />

            <Route path="/create-trip" element={<CreateTrip />} />

            <Route path="/update-trip" element={<UpdateTrip />} />

            <Route path="/become-driver" element={<BecomeDriver />} />

            <Route path="/add-vehicle" element={<AddVehicle />} />

            <Route path="/update-vehicle" element={<UpdateVehicle />} />

            <Route path="/trip/:TripId" element={<Trip />} />

            <Route path="/booking-checkout" element={<BookingCheckout />} />

            <Route path="/my-bookings" element={<MyBookings />} />

            <Route path="/my-trips" element={<MyTrips />} />

            <Route path="/mon-compte" element={<Profile />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </SearchFilterContextProvider>
    </div>
  );
}

export default App;
