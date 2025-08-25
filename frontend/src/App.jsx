import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Admin from "./components/Admin";
import User from "./components/User";
import Register from "./components/Register";
import About from "./components/About";
import AddAuctionForm from "./components/AddAuctionForm";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  const userRole = JSON.parse(atob(token.split(".")[1])).role; // decode JWT

  if (role && userRole !== role) {
    return <Navigate to="/login" />;
  }

  return children;
};

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={ <ProtectedRoute role="admin"> <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <User />
            </ProtectedRoute>
          }
        />
        <Route path="/add-auction" element={<AddAuctionForm/>}/>
        <Route path="*" element={<h2>404 Not Found</h2>} />
      </Routes>
    </Router>
  );
};

export default App;
