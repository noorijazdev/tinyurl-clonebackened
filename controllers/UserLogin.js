import { signJWT } from "../Utils/jwt.js";

export const UserLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userFound = { email, userId: "123" }; // TODO: Replace with real DB user
    const jwtToken = signJWT(userFound);

    res.status(200).json({ ok: true, jwtToken });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};
