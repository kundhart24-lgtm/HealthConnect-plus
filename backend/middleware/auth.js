import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(401).json({ msg: "No token provided" });

    const verified = jwt.verify(token, process.env.JWT_SECRET || "mysecretkey");
    req.user = verified;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
}
