import Leave from "../models/Leave.js";
import User from "../models/User.js";
import sendEmail from "../config/email.js";

// ✅ APPLY LEAVE
export const applyLeave = async (req, res) => {
  try {
    const { reason, fromDate, toDate } = req.body;

    const leave = await Leave.create({
      userId: req.user.id,
      reason,
      fromDate,
      toDate
    });

    res.json({ message: "Leave Applied" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ GET MY LEAVES
export const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ userId: req.user.id });
    res.json(leaves);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ GET ALL LEAVES (ADMIN)
export const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate("userId", "name email");
    res.json(leaves);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ UPDATE STATUS + EMAIL
export const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const leave = await Leave.findById(id);
    leave.status = status;
    await leave.save();

    const user = await User.findById(leave.userId);

    await sendEmail(
      user.email,
      "Leave Update",
      `Hello ${user.name}, your leave is ${status}`
    );

    res.json({ message: "Updated" });

  } catch (err) {
    res.status(500).json(err);
  }
};