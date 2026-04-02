import React,{ useState , useEffect} from 'react'
import axios from 'axios'    //axios package ni download chesam    npm i axios
import './Patients.css'
export default function patients() {
  const[patients,Setpatients]=useState([])
  useEffect(() =>{
    loadPatients()
  },[])    //[]infinite loop avtadi so use chesam
  function loadPatients(){
    axios.get(" https://doc-back.onrender.com/patients")
    .then((res) =>{
      Setpatients(res.data)
      console.log(res)
    })
  }
    return (
    <div className="patients-container">
      <h1 className="title">Patients List</h1>
      <div className="card-container">
        {patients.map((i) => (
          <div className="patient-card" key={i._id}>
            <h2>{i.name}</h2>
            <p><strong>Age:</strong> {i.age}</p>
            <p><strong>Gender:</strong> {i.gender}</p>
            <p><strong>Weight:</strong> {i.weight} kg</p>
            <p><strong>Disease:</strong> {i.disease}</p>
          </div>
        ))}
      </div>
    </div>
  );
}