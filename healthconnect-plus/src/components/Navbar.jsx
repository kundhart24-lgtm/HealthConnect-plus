import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">HealthConnect+</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/doctors">Doctors</Link></li>
        <li><Link to="/donors">Donors</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/reminders">Reminders</Link></li>
        <li><Link to="/emergency">Emergency</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
