import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Register() {

  const { eventId } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {

    axios.post(
      `http://localhost:8080/api/register?eventId=${eventId}`,
      user
    )
    .then(res => {
      alert("Registered Successfully!");
      navigate("/");
    })
    .catch(err => {
      console.log(err);
      alert("Registration Failed");
    });
  };

  return (
    <div className="center">
      <h2>Event Registration</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <br/><br/>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br/><br/>

      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <br/><br/>

      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <br/><br/>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Register;