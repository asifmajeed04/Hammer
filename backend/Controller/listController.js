const Product = require("../Models/listModels");
const mongoose = require("mongoose");
const User=require("../Models/loginModels")

// Assuming you already have a User model with name + email

exports.getProducts = async (req, res) => {
  try {
    //  Populate bidHistory.user and winner.user with name & email
    let products = await Product.find()
      .populate("bidHistory.user", "name email")
      .populate("winner.user", "name email");

    // Check for auction expiry and assign winner
    const updatedProducts = await Promise.all(
      products.map(async (product) => {
        if (
  product.status === "Approved" &&
  product.auctionEndTime &&
  new Date() > product.auctionEndTime &&
  !product.winner.user
) {
  // Find highest bid
  const highestBid = product.bidHistory.sort((a, b) => b.amount - a.amount)[0];
  if (highestBid && highestBid.user) {
    product.winner = {
      user: highestBid.user._id,
      amount: highestBid.amount,
    };
    product.status = "Completed";
    await product.save();
    await product.populate("winner.user", "name email");
  }
}
        return product;
      })
    );

    res.json(updatedProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

exports.updateProductStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    if (status === "Rejected") {
      // If rejected → delete product from DB
      await Product.findByIdAndDelete(id);
      return res.json({ message: "Product rejected and deleted" });
    }

    let updateData = { status };
    if (status === "Approved") {
      updateData.auctionEndTime = new Date(Date.now() + 60 * 60 * 1000); // 1hr later
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Place a new bid
// Place a new bid
exports.placeBid = async (req, res) => {
  const { id } = req.params;
  let { user, amount } = req.body;

  try {
    amount = Number(amount);
    if (!amount || isNaN(amount)) {
      return res.status(400).json({ message: "Invalid bid amount" });
    }

    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.status !== "Approved") {
      return res.status(400).json({ message: `Auction not active (status: ${product.status})` });
    }

    if (new Date() > product.auctionEndTime) {
      return res.status(400).json({ message: `Auction ended at ${product.auctionEndTime}` });
    }

    const minBid = Math.max(product.startingPrice, product.currentBid);
    if (amount <= minBid) {
      return res.status(400).json({ message: `Bid must be greater than ${minBid}, but got ${amount}` });
    }

    // Fetch user details
    const bidUser  = await User.findById(user).select("name email");
    if (!bidUser ) return res.status(404).json({ message: "User  not found" });

    // Update product
    product.currentBid = amount; // Update current bid
    product.bidHistory.push({
      user,
      userName: bidUser .name,
      userEmail: bidUser .email,
      amount,
    });

    await product.save();

    const updatedProduct = await Product.findById(id)
      .populate("bidHistory.user", "name email")
      .populate("winner.user", "name email");

    res.json({ message: "Bid placed successfully", product: updatedProduct });
  } catch (error) {
    console.error("Bid error:", error);
    res.status(500).json({ message: error.message });
  }
};



exports.createProduct = async (req, res) => {
  const { name, description, startingPrice, image } = req.body;

  try {
    const newProduct = new Product({
      name,
      description,
      startingPrice,
      image,
      status: "Pending",
    });
    const savedProduct = await newProduct.save(); // STORED IN MONGODB
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
