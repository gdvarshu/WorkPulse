import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sendEmail from "../config/email.js";

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
};

// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role
    });

    // 📧 EMAIL INTIMATION
   await sendEmail(
  email,
  "Registration Successful",
  "Welcome to WorkPulse 🎉 Your account has been created successfully."
);

    res.json({ message: "User Registered" });

  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { name, password } = req.body;

    const updateData = {};

    if (name) updateData.name = name;

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      updateData.password = hashed;
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true }
    ).select("-password");

    res.json({ message: "Profile Updated", user });

  } catch (err) {
    res.status(500).json(err);
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json("User not found");

    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(400).json("Invalid credentials");

    const token = jwt.sign({ id: user._id }, "workpulse123");

    

    // 📧 EMAIL INTIMATION
    await sendEmail(
      email,
      "Login Alert",
      `Hello ${user.name}, you have successfully logged in.`
    );

    res.json({ token, role: user.role });

  } catch (err) {
    res.status(500).json(err);
  }
  
};