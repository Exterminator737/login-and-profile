import jwt from "jsonwebtoken";

// Middleware to protect routes
export const authMiddleware = (req, res, next) => {
  const token = req.cookies.token; // token sent via httpOnly cookie

  if (!token) return res.status(401).json({ error: "Not authenticated" });

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ error: "Server configuration error" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id; // attach user ID to request
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};
