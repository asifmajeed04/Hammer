import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Register.css'

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/auth/register", {
        name,
        email,
        password,
      });
      alert(res.data.message);
      navigate("/login"); // after registration, go to login
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="over">
    <div className="register-container">
      <div className="insid">
      <h2 className="rt">Register</h2>
      <p>Register to the world of Auction !</p>
      <form onSubmit={handleRegister} className="fm">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="ri"
        /> 
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="ri"
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="ri"
        />
        <div className="bnd"><button type="submit" className="bn">SIGN UP</button></div>
      </form>
      </div>
    </div>
    </div>
  );
};

export default Register;
