const router = require("express").Router();

const authController = require("../controllers/authcontroller");
const authMiddleware = require("../middleware/authmiddleware");

// =========================
// PUBLIC ROUTES
// =========================
router.post("/register", authController.register);
router.post("/login", authController.login);

// Only keep these if they exist in authcontroller.js
if (authController.forgotPassword) {
  router.post("/forgot-password", authController.forgotPassword);
}

if (authController.resetPassword) {
  router.post("/reset-password", authController.resetPassword);
}

if (authController.changePassword) {
  router.post(
    "/change-password",
    authMiddleware,
    authController.changePassword
  );
}

module.exports = router;