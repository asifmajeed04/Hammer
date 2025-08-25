import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Change to match your backend route
        const response = await axios.get("http://localhost:5000/list");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: "20px",background: "#432818", }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" ,color:"white"}}>
        Auction Products
      </h2>
      <p style={{textAlign:"center",color:"white"}}>Browse our exclusive collection of unique and valuable items up for auction. Place your bids and take home rare finds before they’re gone!</p>
      <div style={styles.cardContainer}>
        {products.map((product) => (
          <div key={product._id} style={styles.card}>
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                style={styles.image}
              />
            )}
            <h3 style={styles.title}>{product.name}</h3>
            <p style={styles.description}>{product.description}</p>
            <p style={styles.price}>
              Starting Price: ₹{product.startingPrice}
            </p>
            <Link to="/login" style={styles.button}>
              Bid Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // Max 4 cards per row
    gap: "15px",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.2s ease-in-out",
    width: "100%", // Will fit the grid cell
    height: "auto",
  },
  image: {
    width: "100%",
    height: "280px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  title: {
    fontSize: "1.2rem",
    margin: "10px 0",
    color: "#333",
  },
  description: {
    fontSize: "0.9rem",
    color: "#666",
    marginBottom: "10px",
  },
  price: {
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#2c3e50",
  },
  button: {
    display: "inline-block",
    padding: "8px 15px",
    background: "#007bff",
    color: "#fff",
    borderRadius: "5px",
    textDecoration: "none",
    transition: "background 0.3s ease",
  },
};


export default Home;
