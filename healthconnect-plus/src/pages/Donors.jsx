import React, { useState } from "react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const cities = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose"];

const generateRandomDonors = () => {
  const names = ["John Smith", "Mary Johnson", "Alex Brown", "Sophia Davis", "Liam Miller", "Emma Wilson", "Noah Taylor", "Olivia Anderson", "Ethan Thomas", "Ava Jackson"];
  const donors = [];
  for (let i = 1; i <= 50; i++) {
    const randomName = names[Math.floor(Math.random() * names.length)] + ` ${i}`;
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomBlood = bloodGroups[Math.floor(Math.random() * bloodGroups.length)];
    const randomAge = Math.floor(Math.random() * 43) + 18; // 18-60
    const randomContact = "900" + Math.floor(Math.random() * 9000000 + 1000000);

    donors.push({
      id: i,
      name: randomName,
      city: randomCity,
      bloodGroup: randomBlood,
      age: randomAge,
      contact: randomContact,
    });
  }
  return donors;
};

const Donors = () => {
  const [donors] = useState(generateRandomDonors());
  const [filter, setFilter] = useState({ bloodGroup: "", city: "", minAge: "", maxAge: "" });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter((prev) => ({ ...prev, [name]: value }));
  };

  const filteredDonors = donors.filter((donor) => {
    return (
      (filter.bloodGroup === "" || donor.bloodGroup === filter.bloodGroup) &&
      (filter.city === "" || donor.city === filter.city) &&
      (filter.minAge === "" || donor.age >= Number(filter.minAge)) &&
      (filter.maxAge === "" || donor.age <= Number(filter.maxAge))
    );
  });

  return (
    <div style={styles.container}>
      <h1>Blood Donors</h1>
      <p style={styles.description}>
        Connect with registered blood donors across various cities. Find the right donor quickly and safely.
      </p>

      {/* Filter Section */}
      <div style={styles.filterContainer}>
        <select name="bloodGroup" onChange={handleFilterChange} value={filter.bloodGroup} style={styles.select}>
          <option value="">All Blood Groups</option>
          {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
        </select>
        <select name="city" onChange={handleFilterChange} value={filter.city} style={styles.select}>
          <option value="">All Cities</option>
          {cities.map((city) => <option key={city} value={city}>{city}</option>)}
        </select>
        <input
          type="number"
          name="minAge"
          placeholder="Min Age"
          onChange={handleFilterChange}
          value={filter.minAge}
          style={styles.ageInput}
        />
        <input
          type="number"
          name="maxAge"
          placeholder="Max Age"
          onChange={handleFilterChange}
          value={filter.maxAge}
          style={styles.ageInput}
        />
      </div>

      {/* Donor Cards */}
      <div style={styles.grid}>
        {filteredDonors.map((donor) => (
          <div key={donor.id} style={styles.card}>
            <h3>{donor.name}</h3>
            <p><strong>City:</strong> {donor.city}</p>
            <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
            <p><strong>Age:</strong> {donor.age}</p>
            <p><strong>Contact:</strong> {donor.contact}</p>
            <button style={styles.trackBtn}>Track</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    fontFamily: "Arial, sans-serif",
  },
  description: {
    marginBottom: "1.5rem",
    fontSize: "1.1rem",
    color: "#555",
  },
  filterContainer: {
    display: "flex",
    gap: "1rem",
    marginBottom: "1.5rem",
    flexWrap: "wrap",
  },
  select: {
    padding: "0.5rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    minWidth: "150px",
  },
  ageInput: {
    padding: "0.5rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    width: "100px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#fefefe",
    padding: "1rem",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    transition: "transform 0.2s",
    textAlign: "center",
  },
  trackBtn: {
    marginTop: "0.5rem",
    padding: "0.5rem 1rem",
    backgroundColor: "#e91e63",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Donors;
