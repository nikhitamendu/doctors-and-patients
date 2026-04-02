import React from "react";
import { Link } from "react-router-dom";
import './Navbar.css'

export default function Navbar() {
    return(
        <div className="navbar">
        <Link to="/Home">Home</Link>
        <Link to="/Login">Login</Link>
        <Link to="/Doctors">Doctors</Link>
        <Link to="/Patients">Patients</Link>
        <Link to="/Register">Register</Link>
        </div>
    )
}