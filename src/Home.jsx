import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">HealthCare+</h2>
        <ul className="nav-links">
          <li>Home</li>
          <li>Doctors</li>
          <li>Patients</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Manage Doctors & Patients Easily</h1>
          <p>
            A smart healthcare system to manage doctors, patients,
            appointments, and reports efficiently.
          </p>
          <button className="hero-btn">Get Started</button>
        </div>

        <div className="hero-image">
          <img
            src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
            alt="doctor"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Our Features</h2>

        <div className="feature-cards">
          <div className="card">
            <img src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png" alt="" />
            <h3>Doctor Management</h3>
            <p>View, add and manage doctor details easily.</p>
          </div>

          <div className="card">
            <img src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="" />
            <h3>Patient Records</h3>
            <p>Maintain patient history and reports securely.</p>
          </div>

          <div className="card">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png" alt="" />
            <h3>Appointments</h3>
            <p>Schedule and manage appointments smoothly.</p>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="image-section">
        <img
          src="https://media.istockphoto.com/id/1129223269/vector/doctor-with-stethoscope.jpg"
          alt=""
        />
        <img
          src="https://static.vecteezy.com/system/resources/previews/025/466/955/non_2x/doctor-writing.jpg"
          alt=""
        />
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 HealthCare+ | All Rights Reserved</p>
      </footer>
    </div>
  );
}