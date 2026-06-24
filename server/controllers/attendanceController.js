import Attendance from "../models/Attendance.js";

export const checkIn = async (req, res) => {
  try {
    const today = new Date().toLocaleDateString();

    const exist = await Attendance.findOne({
      userId: req.user.id,
      date: today,
    });

    if (exist) return res.status(400).json("Already checked in");

    const newEntry = new Attendance({
      userId: req.user.id,
      date: today,
      checkIn: new Date().toLocaleTimeString(),
    });

    await newEntry.save();
    res.json("Checked In ✅");
  } catch (err) {
    res.status(500).json(err);
  }
};

export const checkOut = async (req, res) => {
  try {
    const today = new Date().toLocaleDateString();

    const record = await Attendance.findOne({
      userId: req.user.id,
      date: today,
    });

    if (!record) return res.status(400).json("Check-in first");

    record.checkOut = new Date().toLocaleTimeString();
    await record.save();

    res.json("Checked Out ✅");
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getMyAttendance = async (req, res) => {
  try {
    console.log("USER ID:", req.user.id);

    // ✅ STEP 1: Fetch data from DB
    const records = await Attendance.find({
      userId: req.user.id,
    });

    // ✅ STEP 2: Calculate working hours
    const updatedRecords = records.map((rec) => {
      let hours = 0;

      if (rec.checkIn && rec.checkOut) {
        // Convert time strings properly
        const checkInTime = new Date(`1970-01-01T${rec.checkIn}`);
        const checkOutTime = new Date(`1970-01-01T${rec.checkOut}`);

        if (!isNaN(checkInTime) && !isNaN(checkOutTime)) {
          const diff = checkOutTime - checkInTime;
          hours = (diff / (1000 * 60 * 60)).toFixed(2);
        }
      }

      return {
        ...rec._doc,
        date:rec.date, 
        workingHours: Number(hours)||0,
      };
    });

    // ✅ STEP 3: Send response
    res.json(updatedRecords);

  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
};