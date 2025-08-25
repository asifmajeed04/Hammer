const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");



dotenv.config();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;


const listRoutes = require("./Routes/listRoutes");
const authRoutes=require('./Routes/authRoutes');


app.use("/list", listRoutes);
app.use('/auth',authRoutes);



mongoose
  .connect("mongodb://localhost:27017/auction")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => console.log(err));



app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
