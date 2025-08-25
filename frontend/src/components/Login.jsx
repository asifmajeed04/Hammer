import React, { useState } from 'react';
import './login.css';
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });
localStorage.setItem("token", res.data.token);
 if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };
   return (
    <div className="login-container">
    <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back!</h2>
          <p>Login to access your account</p>
        </div>

        <form className='ip' onSubmit={handleLogin}>
          <div className="input-group">
            <label htmlFor="email"></label>
            <div className="input-field">
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
        value={email}
          onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password"></label>
            <div className="input-field">
              <input
                type= "text"
                id="password"
                placeholder="Enter your password"
                value={password}
          onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="remember-forgot">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="login-button" >
        LOG IN
          </button>
          <div className="signup-link">
            Don't have an account? <Link to="/register">Sign up</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

















//  import React, { useState } from 'react';
  //  import axios from 'axios';

  //  const Login = () => {
  //      const [email, setEmail] = useState('');
  //      const [password, setPassword] = useState('');

  //      const handleLogin = async (e) => {
  //          e.preventDefault();
  //          const response = await axios.post('/api/login', { email, password });
  //          // Handle JWT and redirect based on role
  //      };

  //      return (
  //          <form onSubmit={handleLogin}>
  //              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
  //              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
  //              <button type="submit">Login</button>
  //          </form>
  //      );
  //  };

  //  export default Login;
   