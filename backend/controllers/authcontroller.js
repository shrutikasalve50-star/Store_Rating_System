const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const { User } = require("../models");

// temporary in-memory reset storage (OK for internship)
const resetTokens = {};

/* =========================
   REGISTER
========================= */
exports.register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    // basic validation
    if (!name || !email || !password || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role: "normal_user"   // ✅ FIXED HERE
    });

    res.status(201).json({
      message: "User registered successfully",
      user
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   LOGIN
========================= */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ where: { email } });

    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);
    console.log("USER:", user);

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secret",
      { expiresIn: "1d" }
    );

    return res.json({
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    address: user.address,
    role: user.role
  }
});

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    return res.status(500).json({ message: err.message });
  }
};

/* =========================
   RESET PASSWORD
========================= */
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    const data = resetTokens[token];

    if (!data) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    if (Date.now() > data.expires) {
      return res.status(400).json({ message: "Token expired" });
    }

    const user = await User.findByPk(data.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    await user.save();

    delete resetTokens[token];

    res.json({ message: "Password reset successful" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};