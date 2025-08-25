import React, { useEffect, useState } from "react";
import axios from "axios";
import "./User.css";
import AddAuctionForm from "./AddAuctionForm";
import { useNavigate } from "react-router-dom";

const User = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bidAmount, setBidAmount] = useState({});
  const [winnerInfo, setWinnerInfo] = useState(null);
  const navigate = useNavigate();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/list");
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);

  // Add product
  const handleAddProduct = async (newProduct) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/list",
        newProduct
      );
      setMessage("Product added successfully!");
      setProducts([...products, response.data]);
      setIsModalOpen(false);
    } catch (error) {
      setMessage("Error adding product: " + error.message);
    }
  };

  // Place a bid
  const handleBid = async (id) => {
  const token = localStorage.getItem("token");
  const userId = token ? JSON.parse(atob(token.split(".")[1])).id : null; // the user ID is stored in the token

  if (!userId) {
    setMessage("User  not logged in");
    return;
  }

  try {
    const response = await axios.post(
      `http://localhost:5000/list/${id}/bid`,
      {
        user: userId, // Use the dynamic user ID
        amount: Number(bidAmount[id]),
      }
    );

    setProducts((prevProducts) =>
      prevProducts.map((p) => (p._id === id ? response.data.product : p))
    );

    setMessage(response.data.message);
  } catch (error) {
    setMessage(error.response?.data?.message || "Error placing bid");
  }
};




// for displaying winner info
  // Close the message modal
  const closeMessage = () => {
    setIsModalOpen(false);
    setWinnerInfo(null); // Clear winner info when closed
  };
  // Check for winner info
  useEffect(() => {
    const checkWinners = () => {
      products.forEach((product) => {
        if (product.status === "Completed" && product.winner?.user) {
          setWinnerInfo({
            user: product.winner.user.name,
            amount: product.winner.amount,
          });
          setIsModalOpen(true); // Open modal if there's a winner
        }
      });
    };
    checkWinners();
  }, [products]);

  return (
    <div className="user-dashboard">
      <h1 className="subh">USER DASHBOARD</h1>
      <h2 className="subh">Auction Items</h2>

      {/* Auction Items */}
      <div className="card-container">
        {(() => {
          const now = new Date();
          const activeProducts = products.filter(
            (product) =>
              product.status === "Approved" &&
              product.auctionEndTime &&
              new Date(product.auctionEndTime) > now
          );

          return activeProducts.length > 0 ? (
            activeProducts.map((product) => (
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
                  <p>
                    Current Bid: ${product.currentBid || product.startingPrice}
                  </p>

                  <div className="bid-section">
                    <input
                      type="number"
                      placeholder="Enter your bid"
                      value={bidAmount[product._id] || ""}
                      onChange={(e) =>
                        setBidAmount({
                          ...bidAmount,
                          [product._id]: Number(e.target.value),
                        })
                      }
                    />
                    <button onClick={() => handleBid(product._id)}>
                      Place Bid
                    </button>
                    
                  </div>
                </div>
              </div>
            ))
          ) : (
          <div className="no-av">  <pre >No products available for auction ☹️</pre> </div> 
          );
        })()}
      </div>

      {/* Floating Add Button */}
      <button className="add-button" onClick={() => navigate("/add-auction")}>
        +
      </button>

          {/* Popup Message for Winner */}
      {isModalOpen && winnerInfo && (
        <div className="popup-message">
          <div className="popup-content">
            <h2>Congratulations!</h2>
            <p>
              You won the auction with a bid of ${winnerInfo.amount}!
            </p>
            <button onClick={closeMessage}>Close</button>
          </div>
        </div>
      )}



    
    </div>
  );
};

export default User;
