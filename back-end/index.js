// index.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Basic route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Routes
const itemRoutes = require("./routes/items");
app.use("/items", itemRoutes);
// const contactRoutes = require("./routes/contact");
// app.use("/contact", contactRoutes);
const contactRoutes = require("./routes/contactRoutes");
app.use("/api", contactRoutes);
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

