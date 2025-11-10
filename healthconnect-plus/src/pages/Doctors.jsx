import React, { useState } from "react";

const generateRandomDoctors = () => {
  const firstNames = ["John", "Mary", "Alex", "Sophia", "Liam", "Emma", "Noah", "Olivia", "Ethan", "Ava"];
  const lastNames = ["Smith", "Johnson", "Brown", "Davis", "Miller", "Wilson", "Taylor", "Anderson"];
  const specialties = [
    "Cardiologist",
    "Dermatologist",
    "Pediatrician",
    "Neurologist",
    "Orthopedic",
    "General Physician",
    "Gynecologist",
    "ENT Specialist",
    "Oncologist",
    "Dentist"
  ];
  const qualifications = ["MBBS", "MD", "DO", "MS", "PhD"];
  const genders = ["Male", "Female"];
  const clinics = ["Sunrise Clinic", "HealthFirst Center", "WellCare Hospital", "City Medical Hub", "Prime Health Clinic", "CarePlus Center", "LifeLine Hospital", "Healing Hands Clinic"];

  const doctors = [];
  for (let i = 1; i <= 40; i++) {
    const randomName = 
      firstNames[Math.floor(Math.random() * firstNames.length)] + " " + 
      lastNames[Math.floor(Math.random() * lastNames.length)];
    const randomSpecialty = specialties[Math.floor(Math.random() * specialties.length)];
    const randomQualification = qualifications[Math.floor(Math.random() * qualifications.length)];
    const randomGender = genders[Math.floor(Math.random() * genders.length)];
    const randomContact = "900" + Math.floor(Math.random() * 9000000 + 1000000);
    const randomClinic = clinics[Math.floor(Math.random() * clinics.length)];

    doctors.push({
      id: i,
      name: randomName,
      specialty: randomSpecialty,
      qualification: randomQualification,
      gender: randomGender,
      contact: randomContact,
      clinic: randomClinic
    });
  }

  return doctors;
};

const Doctors = () => {
  const [doctors] = useState(generateRandomDoctors());
  const [showBooking, setShowBooking] = useState(null); // store doctor id to show booking options

  const handleBooking = (id) => {
    setShowBooking(id === showBooking ? null : id); // toggle booking options
  };

  return (
    <div style={styles.container}>
      <h1>Our Doctors</h1>
      <p style={styles.description}>
        Meet our experienced doctors across various specialties. You can contact or book an appointment with any doctor directly.
      </p>
      <div style={styles.grid}>
        {doctors.map((doc) => (
          <div key={doc.id} style={styles.card}>
            <h3>{doc.name}</h3>
            <p><strong>Specialty:</strong> {doc.specialty}</p>
            <p><strong>Qualification:</strong> {doc.qualification}</p>
            <p><strong>Gender:</strong> {doc.gender}</p>
            <p><strong>Clinic:</strong> {doc.clinic}</p>
            <p><strong>Contact:</strong> {doc.contact}</p>
            <button style={styles.contactBtn}>Contact</button>
            <button style={styles.bookBtn} onClick={() => handleBooking(doc.id)}>Book Appointment</button>

            {showBooking === doc.id && (
              <div style={styles.bookingOptions}>
                <button style={styles.optionBtn}>Online</button>
                <button style={styles.optionBtn}>Offline</button>
              </div>
            )}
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#f5f5f5",
    padding: "1rem",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  },
  contactBtn: {
    marginTop: "0.5rem",
    marginRight: "0.5rem",
    padding: "0.5rem 1rem",
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  bookBtn: {
    marginTop: "0.5rem",
    padding: "0.5rem 1rem",
    backgroundColor: "#ff9800",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  bookingOptions: {
    marginTop: "0.5rem",
    display: "flex",
    gap: "0.5rem",
  },
  optionBtn: {
    padding: "0.5rem 1rem",
    backgroundColor: "#4caf50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Doctors;
