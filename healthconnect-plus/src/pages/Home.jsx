// src/pages/Home.jsx
import React from "react";
import "./Home.css"; // Make sure to create Home.css for styling

// Sample health tips / quotes
const healthTips = [
  "Take care of your body. It's the only place you have to live.",
  "An apple a day keeps the doctor away.",
  "Drink plenty of water and stay hydrated.",
  "Exercise regularly for a healthy heart.",
  "Sleep well to boost your immunity."
];

// Cards for entities
const entities = [
  { name: "Doctors", description: "Find top doctors & book appointments", link: "/doctors", icon: "👨‍⚕️" },
  { name: "Donors", description: "Locate blood donors near you", link: "/donors", icon: "🩸" },
  { name: "Shop", description: "Order medicines & healthcare products", link: "/shop", icon: "💊" },
  { name: "Reminders", description: "Track medicine timings & dosage", link: "/reminders", icon: "⏰" },
  { name: "Emergency Help", description: "Quick steps for medical emergencies", link: "/emergency", icon: "🚑" }
];

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to HealthConnect+</h1>
          <p>Your complete health companion — doctors, medicines, donors & emergencies in one app</p>
          <a href="#entities" className="hero-button">Get Started</a>
        </div>
      </section>

      {/* Entity Cards */}
      <section className="entities" id="entities">
        {entities.map((entity, index) => (
          <div className="entity-card" key={index}>
            <div className="entity-icon">{entity.icon}</div>
            <h3>{entity.name}</h3>
            <p>{entity.description}</p>
            <a href={entity.link} className="entity-button">Go</a>
          </div>
        ))}
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How HealthConnect+ Works</h2>
        <div className="steps">
          <div className="step">
            <h3>1. Add Your Health Info</h3>
            <p>Set up your profile and medicine reminders.</p>
          </div>
          <div className="step">
            <h3>2. Find Doctors & Book</h3>
            <p>Search for doctors by specialty and book appointments online or offline.</p>
          </div>
          <div className="step">
            <h3>3. Order Medicines</h3>
            <p>Browse medicines and healthcare products with expiry and dosage tracking.</p>
          </div>
          <div className="step">
            <h3>4. Emergency Help</h3>
            <p>Access step-by-step emergency guidance instantly.</p>
          </div>
        </div>
      </section>

      {/* Health Tips Section */}
      <section className="health-tips">
        <h2>Daily Health Tips</h2>
        <div className="tips-slider">
          {healthTips.map((tip, index) => (
            <div className="tip-card" key={index}>
              <p>💡 {tip}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
