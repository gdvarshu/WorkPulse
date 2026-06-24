import express from "express";
import { checkIn, checkOut, getMyAttendance } from "../controllers/attendanceController.js";
import verifyToken from "../middleware/auth.js";
console.log("Attendance Routes Loaded ✅");
const router = express.Router();

router.post("/checkin", verifyToken, checkIn);
router.post("/checkout", verifyToken, checkOut);
router.get("/my", verifyToken, getMyAttendance);
router.get("/test", (req, res) => {
  res.send("Attendance route working ✅");
});
export default router;