import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "defaultSecret";

export const signJWT = (userData) => {
  return jwt.sign(userData, SECRET, { expiresIn: "1h" });
};

export const verifyJWT = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    return null;
  }
};
