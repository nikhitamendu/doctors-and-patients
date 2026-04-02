import { useState } from "react";
import axios from "axios";
import './Register.css'

export default function Register() {
  const [doctor, setDoctor] = useState({
    name: "",
    salary: "",
    gender: "",
    age: "",
    specialization:""
  });
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setDoctor({ ...doctor, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("https://doc-back.onrender.com/doctors", doctor);
      setMessage(" Doctor registered successfully!");
      console.log("Doctor added:", res.data);
      setDoctor({ name: "", salary: "", gender: "", age: "",specialization:"" });
    } catch (err) {
      console.error(err);
      setMessage(" Failed to register doctor. Try again.");
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h3 className="text-center mb-4">Register Doctor</h3>
      {message && (
        <div
          className={`alert ${
            message.startsWith("") ? "alert-success" : "alert-danger"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={doctor.name}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter doctor's name"
            required
          />
        </div>

        <div className="mb-3">
          <label>Salary</label>
          <input
            type="text"
            name="salary"
            value={doctor.salary}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter salary"
            required
          />
        </div>

        <div className="mb-3">
          <label>Gender</label>
          <input
            type="text"
            name="gender"
            value={doctor.gender}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter Gender"
            required
          />
        </div>

        <div className="mb-3">
          <label>Age</label>
          <input
            type="text"
            name="age"
            value={doctor.age}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter age "
            required
          />
        </div>
        <div className="mb-3">
          <label>Specialization</label>
          <input
            type="text"
            name="specialization"
            value={doctor.specialization}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter  specialiazation"
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Register Doctor
        </button>
      </form>
    </div>
  );
}
