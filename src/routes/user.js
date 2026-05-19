const express = require("express");
const { register, login, currentUser, verifyAccount, resendVerificationCode } = require("../controller/user");
const { authMiddleWare } = require("../Middleware/verifyToken");
const { registerValidator, loginValidator } = require("../validators/user");

const router = express.Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.get("/currentUser", authMiddleWare, currentUser);
router.post("/verifyAccount", verifyAccount);
router.post("/resendVerificationCode", resendVerificationCode); 
module.exports = router;