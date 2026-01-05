const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const ConnectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

ConnectDB();

app.use("/api/auth",authRoutes);
app.use("/api/patients",patientRoutes);
app.use("/api/appointments",appointmentRoutes);

const PORT = process.env.PORT;

app.listen(PORT,()=>console.log("Medical App starts running..."));
