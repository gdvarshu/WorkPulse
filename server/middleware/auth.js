import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("HEADER:", authHeader); // 🔥 debug

    if (!authHeader) {
      return res.status(401).json("No token");
    }

    // ✅ FIX: extract token correctly
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    console.log("TOKEN EXTRACTED:", token);

    const decoded = jwt.verify(token, "workpulse123"); // ⚠️ must match login
    console.log("JWT SECRET:", process.env.JWT_SECRET);

    console.log("DECODED:", decoded);

    req.user = decoded;

    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message); // 🔥 THIS WILL SHOW REAL ISSUE
    return res.status(401).json("Invalid token");
  }
};

export default verifyToken;