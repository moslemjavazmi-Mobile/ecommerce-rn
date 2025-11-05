// // import { Router } from "express";
// // import { register, login } from "../controllers/authController";

// // const router = Router();

// // router.post("/register", register);
// // router.post("/login", login);

// // export default router;
// import express from "express";
// import { sendCode, verifyCode } from "../controllers/authController";

// const router = express.Router();

// router.post("/send-code", sendCode);
// router.post("/verify-code", verifyCode);

// export default router;
//api/routes/authRoutes.ts
import { Router } from "express";
import { sendCode, verifyCode } from "../controllers/authController";

const router = Router();

router.post("/send-code", sendCode);
router.post("/verify-code", verifyCode);

export default router;
