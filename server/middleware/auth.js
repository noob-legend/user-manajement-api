import jwt from "jsonwebtoken";
import env from "dotenv";
env.config();

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "tidak ditemukan adanya token" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.SECRET_JWT);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: "sorry token sudah tidak valid" });
  }
};

export default auth;
