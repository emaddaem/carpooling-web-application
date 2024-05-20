import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { themeSettings } from "theme";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from 'scenes/login';
import Layout from 'scenes/layout';
import Dashboard from 'scenes/dashboard';
import Passengers from 'scenes/passengers';
import Drivers from 'scenes/drivers';
import Trips from 'scenes/trips';
import Profile from 'scenes/profile';
import Bookings from 'scenes/bookings';
import { useAuthContext } from "hooks/useAuthContext";

function App() {
  const { user } = useAuthContext()
  const mode = useSelector((state) => state.global.mode);
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  return (
    <div className="app">
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={user ? <Layout token={user} /> : <Navigate to='/login' />}>
              <Route path="/" element={<Navigate to='/analytics' replace />} />
              <Route path="/analytics" element={user ? <Dashboard token={user} /> : <Navigate to='/login' />} />
              <Route path="/bookings" element={user ? <Bookings token={user} /> : <Navigate to='/login' />} />
              <Route path="/trips" element={user ? <Trips token={user} /> : <Navigate to='/login' />} />
              <Route path="/passengers" element={user ? <Passengers token={user} /> : <Navigate to='/login' />} />
              <Route path="/drivers" element={user ? <Drivers token={user} /> : <Navigate to='/login' />} />
              <Route path="/profile" element={user ? <Profile token={user} /> : <Navigate to='/login' />} />
            </Route>
          </Routes>
        </ThemeProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
