import { verifyJWT } from "../Utils/jwt.js";

export const AdminRequests = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return res.status(401).json({ message: "Token missing" });

    const token = authHeader.split("Bearer ")[1];
    const userInfo = verifyJWT(token);

    if (!userInfo) {
      return res.status(401).json({ message: "Login expired" });
    }

    res.status(200).json({ ok: true, userInfo });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};
