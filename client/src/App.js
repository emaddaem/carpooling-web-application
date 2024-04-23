import "./styles/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Login } from "./pages/auth/Login";
import { Signup } from "./pages/auth/Signup";
import { SearchTrip } from "./pages/SearchTrip";
import { SearchFilterContextProvider } from "./context/SearchFilterContext";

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
        </Routes>

        <Footer />
      </BrowserRouter>
      </SearchFilterContextProvider>
    </div>
  );
}

export default App;
