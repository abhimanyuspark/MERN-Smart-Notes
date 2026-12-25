import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/genJWT.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sanitizeUser = (user) => {
  const { password: _, ...userData } = user.toObject();
  return userData;
};

export const registerUser = async (req, res) => {
  try {
    const rawName = req.body?.name;
    const rawEmail = req.body?.email;
    const rawPassword = req.body?.password;

    if (
      typeof rawName !== "string" ||
      typeof rawEmail !== "string" ||
      typeof rawPassword !== "string"
    ) {
      return res.status(400).json({ message: "Valid credentials are required!" });
    }

    const name = rawName.trim();
    const email = rawEmail.trim().toLowerCase();
    const password = rawPassword;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Credentials are required!" });
    }

    if (name.length < 2 || name.length > 50) {
      return res
        .status(400)
        .json({ message: "Name must be between 2 and 50 characters" });
    }

    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (password.length < 4 || password.length > 64) {
      return res
        .status(400)
        .json({ message: "Password must be between 4 and 64 characters" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    generateToken(user._id, res);
    return res.status(201).json(sanitizeUser(user));
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ message: "User already exists" });
    }
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const rawEmail = req.body?.email;
    const rawPassword = req.body?.password;

    if (typeof rawEmail !== "string" || typeof rawPassword !== "string") {
      return res.status(400).json({ message: "Valid credentials are required!" });
    }

    const email = rawEmail.trim().toLowerCase();
    const password = rawPassword;

    if (!email || !password || !EMAIL_REGEX.test(email) || password.length > 64) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: "Account has been blocked" });
    }

    generateToken(user._id, res);
    return res.json(sanitizeUser(user));
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    return res.json({ message: "Logout successful" });
  } catch (error) {
    console.error("Logout Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const refreshToken = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (error) {
    console.error("Refresh Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
