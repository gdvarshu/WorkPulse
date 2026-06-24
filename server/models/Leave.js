import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  reason: String,
  fromDate: String,
  toDate: String,
  status: { type: String, default: "Pending" }
});

export default mongoose.model("Leave", leaveSchema);