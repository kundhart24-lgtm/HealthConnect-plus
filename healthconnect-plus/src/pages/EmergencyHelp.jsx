import React from "react";
import "./EmergencyHelp.css";

const emergencies = [
  {
    title: "Heart Attack",
    steps: [
      "Call emergency services immediately.",
      "Keep patient calm and seated or lying down.",
      "Loosen tight clothing.",
      "Give aspirin if not allergic."
    ],
    medicines: ["Aspirin", "Nitroglycerin"],
    color: "#ff4d4d" // red for critical
  },
  {
    title: "Burns",
    steps: [
      "Cool the burn under running water for 10-15 minutes.",
      "Cover with sterile gauze.",
      "Do NOT apply toothpaste or butter."
    ],
    medicines: ["Burnol", "Silverex Cream"],
    color: "#ff9933" // orange
  },
  {
    title: "Fracture",
    steps: [
      "Immobilize the injured area.",
      "Apply cold pack to reduce swelling.",
      "Avoid moving the patient unnecessarily."
    ],
    medicines: ["Paracetamol", "Splint"],
    color: "#3399ff" // blue
  },
  {
    title: "Snake Bite",
    steps: [
      "Keep the person still.",
      "Tie a band loosely above bite.",
      "Get to hospital immediately."
    ],
    medicines: ["Antivenom (hospital only)"],
    color: "#33cc33" // green
  },
  {
    title: "Stroke",
    steps: [
      "Act F.A.S.T: Face, Arms, Speech, Time.",
      "Keep patient safe and calm.",
      "Call ambulance immediately."
    ],
    medicines: ["No self-medication; rush to hospital"],
    color: "#ff1a75" // dark pink
  },
  {
    title: "Choking",
    steps: [
      "Perform Heimlich maneuver.",
      "Encourage coughing.",
      "Seek medical help immediately."
    ],
    medicines: ["—"],
    color: "#9966ff" // purple
  }
];

const EmergencyHelp = () => {
  return (
    <div className="emergency-page">
      <h1>Emergency Help</h1>
      <p>Quick steps and medicines to act fast in any emergency situation.</p>
      <div className="emergency-cards">
        {emergencies.map((item, index) => (
          <div
            className="emergency-card"
            key={index}
            style={{ borderTop: `5px solid ${item.color}` }}
          >
            <h2>{item.title}</h2>
            <h4>Steps:</h4>
            <ol>
              {item.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
            <h4>Recommended Medicines:</h4>
            <ul>
              {item.medicines.map((med, i) => (
                <li key={i}>{med}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmergencyHelp;
