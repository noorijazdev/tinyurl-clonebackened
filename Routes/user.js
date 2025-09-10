import express from "express";
import { UserLogin } from "../controllers/UserLogin.js";
import { AdminRequests } from "../controllers/AdminRequest.js";

const router = express.Router();

router.post("/login", UserLogin);
router.get("/requests", AdminRequests);

export default router;
