const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect("mongodb://127.0.0.1:27017/nexgenDB")
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log("MongoDB connection error:", err));

const admissionSchema = new mongoose.Schema({
  name: String,
  email: String,
  branch: String,
  specialization: String,
  fee: String,
  preferences: String,
  createdAt: { 
    type: Date,
    default: Date.now
  }
});

const Admission = mongoose.model("Admission", admissionSchema);

app.post("/api/admissions", async (req, res) => {
  try {
    const { name, email, branch, specialization, fee, preferences } = req.body;

    if (!name || !email || !branch || !specialization || !fee) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const newAdmission = new Admission({
      name,
      email,
      branch,
      specialization,
      fee,
      preferences
    });

    await newAdmission.save();

    res.status(201).json({
      message: "Admission submitted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});