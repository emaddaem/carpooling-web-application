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
import { BecomeDriver } from "./pages/BecomeDriver";
import { Test } from "./pages/test";
import { Trip } from "./pages/Trip";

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

            <Route path="/become-driver" element={<BecomeDriver />} />

            <Route path="/trip/:TripId" element={<Trip />} />

            <Route path="/test" element={<Test />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </SearchFilterContextProvider>
    </div>
  );
}

export default App;
