import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {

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

  const handleSignup = () => {

    axios.post("http://localhost:8080/api/auth/signup", user)
      .then(res => {

        alert(res.data);

        if (res.data === "Signup Successful") {
          navigate("/login");
        }

      })
      .catch(err => {
        console.log(err);
        alert("Error during signup");
      });
  };

  return (
    <div className="center">
      <h2>Signup</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <br/><br/>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br/><br/>

      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <br/><br/>

      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <br/><br/>

      <button onClick={handleSignup}>Signup</button>

      <p>Already have an account?</p>
      <button onClick={() => navigate("/login")}>
        Login
      </button>
    </div>
  );
}

export default Signup;