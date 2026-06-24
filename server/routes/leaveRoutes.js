import express from "express";
import verifyToken from "../middleware/auth.js";
import {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus
} from "../controllers/leaveController.js";

const router = express.Router();

router.post("/apply", verifyToken, applyLeave);
router.get("/my", verifyToken, getMyLeaves);

// admin
router.get("/all", verifyToken, getAllLeaves);
router.put("/:id", verifyToken, updateLeaveStatus);

export default router;