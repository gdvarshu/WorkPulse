import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import authRoutes from "./routes/authRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import adminRoutes from "./routes/adminRoutes.js"
import leaveRoutes from "./routes/leaveRoutes.js"

const app = express();

app.use(express.json());
app.use(cors());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/admin",adminRoutes)
app.use("/api/leave", leaveRoutes);

// DB connect
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("DB Connected ✅"))
  .catch(err => console.log(err));

// server
app.listen(5000, () => console.log("Server running on port 5000"));