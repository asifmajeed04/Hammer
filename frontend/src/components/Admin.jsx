import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Admin.css";

const Admin = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/list");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
    const interval = setInterval(fetchProducts, 1000); // refresh every 1s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const removeExpiredAuctions = () => {
      const now = new Date();
      setProducts((prevProducts) =>
        prevProducts.filter((product) => {
          if (product.status === "Completed" && product.auctionEndTime) {
            const auctionEndTime = new Date(product.auctionEndTime);
            // Check if the auction ended more than 1 hour ago
            return now - auctionEndTime < 60 * 60 * 1000; // 1 hour in milliseconds
          }
          return true; // Keep non-completed products
        })
      );
    };
    const interval = setInterval(removeExpiredAuctions, 1000); // Check every 1s
    return () => clearInterval(interval);
  }, [products]);

  const handleAccept = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/list/${id}`, {
        status: "Approved",
      });
      setProducts(
        products.map((product) =>
          product._id === id ? { ...product, status: "Approved" } : product
        )
      );
    } catch (error) {
      console.error("Error accepting product:", error);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/list/${id}`, {
        status: "Rejected",
      });
      setProducts(
        products.map((product) =>
          product._id === id ? { ...product, status: "Rejected" } : product
        )
      );
    } catch (error) {
      console.error("Error rejecting product:", error);
    }
  };

  const formatTimeLeft = (endTime) => {
    const diff = new Date(endTime) - new Date();
    if (diff <= 0) return "Auction Ended";
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  return (
    <div className="admin-dashboard">
      <h1 style={{ fontFamily: "'Poppins', sans-serif" }}>Admin Dashboard</h1>
      <h2
        style={{
          paddingLeft: "42%",
          fontFamily: "'Poppins', sans-serif",
          paddingBottom: "25px",
          paddingTop: "5px",
        }}
      >
        Auction Items
      </h2>
      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product._id}>
            <img
              src={product.image}
              alt={product.name}
              className="card-image"
            />
            <div className="card-content">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Starting Price: ${product.startingPrice}</p>
              <p>Status: {product.status}</p>
              {product.status === "Pending" && (
                <>
                  <button onClick={() => handleAccept(product._id)}>
                    Accept
                  </button>
                  <button onClick={() => handleReject(product._id)}>
                    Reject
                  </button>
                </>
              )}
              {product.status === "Approved" && (
                <>
                  <p>Time Left: {formatTimeLeft(product.auctionEndTime)}</p>
                  {product.bidHistory?.length > 0 && (
                    <p>
                      Highest Bid: $
                      {Math.max(...product.bidHistory.map((b) => b.amount))} by{" "}
                      {
                        product.bidHistory.find(
                          (b) =>
                            b.amount ===
                            Math.max(...product.bidHistory.map((x) => x.amount))
                        )?.user?.name
                      }
                    </p>
                  )}
                </>
              )}
              {product.status === "Completed" && product.winner?.user && (
                <p>
                  Winner: {product.winner.user} (${product.winner.amount})
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
