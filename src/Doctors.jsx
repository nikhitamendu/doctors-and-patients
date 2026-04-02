import React,{ useState , useEffect} from 'react'
import axios from 'axios'    //axios package ni download chesam    npm i axios
import './Doctors.css'

export default function Doctors() {
  const[doctors,Setdoctors]=useState([])
  useEffect(() =>{
    loadDoctors()
  },[])    //[]infinite loop avtadi so use chesam
  function loadDoctors(){
    axios.get("https://doc-back.onrender.com/doctors")
    .then((res) =>{
      Setdoctors(res.data)
    })
  }
  return (
    <div className="doctors-container">
      <h1 className="title">Doctors List</h1>
      <div className="cards-wrapper">
        {doctors.map((i) => (
          <div className="doctor-card" key={i._id}>
            <h2>{i.name}</h2>
            <p><strong>Age:</strong> {i.age}</p>
            <p><strong>Gender:</strong> {i.gender}</p>
            <p><strong>Salary:</strong> ₹{i.salary}</p>
            <p><strong>Specialization:</strong> {i.specialization}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
