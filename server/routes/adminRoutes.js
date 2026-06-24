import express from "express";
import verifyToken from "../middleware/auth.js";
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";

const router = express.Router();

// ✅ Get all users
router.get("/users", verifyToken, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ✅ Get all attendance
router.get("/attendance", verifyToken, async (req, res) => {
  try {
    const records = await Attendance.find().populate("userId", "name email");
    res.json(records);
  } catch (err) {
    res.status(500).json(err);
  }
  // ✅ Monthly Reports
router.get("/reports", verifyToken, async (req, res) => {
  try {

    const records = await Attendance.find()
      .populate("userId", "name email");

    const updated = records.map((rec) => {

      let hours = 0;

      if (rec.checkIn && rec.checkOut) {

        const checkInTime = new Date(`1970-01-01T${rec.checkIn}`);
        const checkOutTime = new Date(`1970-01-01T${rec.checkOut}`);

        const diff = checkOutTime - checkInTime;

        hours = (diff / (1000 * 60 * 60)).toFixed(2);
      }

      return {
        userName: rec.userId?.name,
        email: rec.userId?.email,
        date: rec.date,
        workingHours: hours,
      };
    });

    res.json(updated);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});
});

export default router;