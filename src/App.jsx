import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Doctors from "./Doctors.jsx";
import Patients from "./Patients.jsx";
import Register from "./Register.jsx";
import Navbar from "./Navbar.jsx";

export default function App() {
  return(
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/Home"element={<Home/>}/>
        <Route path="/Login"element={<Login/>}/>
        <Route path="/Doctors"element={<Doctors/>}/>
        <Route path="/Patients"element={<Patients/>}/>
        <Route path="/Register"element={<Register/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
} 