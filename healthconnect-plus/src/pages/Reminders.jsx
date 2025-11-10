import React, { useState, useEffect } from "react";

export default function Reminders() {
  const [meds, setMeds] = useState([]);
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");

  const addReminder = () => {
    setMeds([...meds, { name, dosage, time, taken: false }]);
    setName(""); setDosage(""); setTime("");
  };

  const toggleTaken = (index) => {
    const newMeds = [...meds];
    newMeds[index].taken = !newMeds[index].taken;
    setMeds(newMeds);
  };

  const getProgress = () => {
    if (meds.length === 0) return 0;
    return (meds.filter(m => m.taken).length / meds.length) * 100;
  };

  return (
    <div className="container">
      <h1>Reminders</h1>
      <div className="card">
        <input placeholder="Medicine Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Dosage (mg)" value={dosage} onChange={e => setDosage(e.target.value)} />
        <input type="time" value={time} onChange={e => setTime(e.target.value)} />
        <button onClick={addReminder}>Add Reminder</button>
      </div>

      <h2>Today's Medications</h2>
      <div className="grid">
        {meds.map((m, i) => (
          <div key={i} className="card">
            <h3>{m.name}</h3>
            <p>Dosage: {m.dosage}mg</p>
            <p>Time: {m.time}</p>
            <button onClick={() => toggleTaken(i)} style={{ backgroundColor: m.taken ? "green" : "#0b6e4f" }}>
              {m.taken ? "Taken" : "Mark as Taken"}
            </button>
          </div>
        ))}
      </div>

      <h3>Progress: {getProgress()}%</h3>
    </div>
  );
}
