import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Donors from "./pages/Donors";
import Shop from "./pages/Shop";
import Reminders from "./pages/Reminders";
import EmergencyHelp from "./pages/EmergencyHelp";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

function App() {
  return (
    <div>
      {/* Navbar will only show after login */}
      <Routes>
        {/* Default route → Login */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* After login, show these pages */}
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />
        <Route
          path="/doctors"
          element={
            <>
              <Navbar />
              <Doctors />
            </>
          }
        />
        <Route
          path="/donors"
          element={
            <>
              <Navbar />
              <Donors />
            </>
          }
        />
        <Route
          path="/shop"
          element={
            <>
              <Navbar />
              <Shop />
            </>
          }
        />
        <Route
          path="/reminders"
          element={
            <>
              <Navbar />
              <Reminders />
            </>
          }
        />
        <Route
          path="/emergency"
          element={
            <>
              <Navbar />
              <EmergencyHelp />
            </>
          }
        />

        {/* Redirect unknown routes to login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
