const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const itemRoutes = require("./routes/items");
const contactRoutes = require("./routes/contactRoutes");
const authRoutes = require("./routes/authRoutes");
const uploadRoutes = require("./routes/uploadRoutes"); // إضافة route الرفع

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// الاتصال ب MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Route أساسي
app.get("/", (req, res) => res.send("Server is running"));

// جعل مجلد الصور متاحًا
app.use('/uploads', express.static('uploads'));

// Routes
app.use("/items", itemRoutes);
app.use("/api", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", uploadRoutes); // Route رفع الصور

// بدء السيرفر
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
