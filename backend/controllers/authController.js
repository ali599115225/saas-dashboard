import User from "../models/User.js";
import Session from "../models/Session.js";
import PasswordResetToken from "../models/PasswordResetToken.js";
import EmailVerificationToken from "../models/EmailVerificationToken.js";

import {
  generateAccessToken,
  generateRefreshToken,
  createSession,
  invalidateSession,
  invalidateAllSessions,
  verifyRefreshToken,
} from "../services/tokenService.js";

import {
  sendPasswordResetEmail,
  sendEmailVerification,
} from "../services/emailService.js";

import dayjs from "dayjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

// ===============================
// Helper: Send Tokens as Cookies
// ===============================
function sendAuthCookies(res, accessToken, refreshToken) {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

// ===============================
// POST /login
// ===============================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken();

    await createSession(
      user.id,
      refreshToken,
      req.headers["user-agent"],
      req.ip
    );

    sendAuthCookies(res, accessToken, refreshToken);

    res.json({
      message: "Login successful",
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// GET /me
// ===============================
export const me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "name", "email", "isEmailVerified"],
    });

    res.json({ user });
  } catch (err) {
    console.error("Me error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /refresh
// ===============================
export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken)
      return res.status(401).json({ message: "No refresh token" });

    const session = await verifyRefreshToken(refreshToken);
    if (!session)
      return res.status(401).json({ message: "Invalid refresh token" });

    const user = await User.findByPk(session.userId);
    if (!user)
      return res.status(401).json({ message: "User not found" });

    await invalidateSession(refreshToken);

    const newRefreshToken = generateRefreshToken();
    await createSession(
      user.id,
      newRefreshToken,
      req.headers["user-agent"],
      req.ip
    );

    const newAccessToken = generateAccessToken(user);

    sendAuthCookies(res, newAccessToken, newRefreshToken);

    res.json({ message: "Token refreshed" });
  } catch (err) {
    console.error("Refresh error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /logout
// ===============================
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      await invalidateSession(refreshToken);
    }

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.json({ message: "Logged out successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /logout-all
// ===============================
export const logoutAll = async (req, res) => {
  try {
    await invalidateAllSessions(req.user.id);

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.json({ message: "Logged out from all devices" });
  } catch (err) {
    console.error("Logout all error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /forgot-password
// ===============================
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.json({ message: "If this email exists, a reset link was sent" });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = dayjs().add(15, "minute").toDate();

    await PasswordResetToken.create({
      userId: user.id,
      token,
      expiresAt,
      used: false,
    });

    await sendPasswordResetEmail(user.email, token);

    res.json({ message: "If this email exists, a reset link was sent" });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /reset-password
// ===============================
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    const record = await PasswordResetToken.findOne({ where: { token } });

    if (!record || record.used) {
      return res.status(400).json({ message: "Invalid or used token" });
    }

    if (dayjs().isAfter(dayjs(record.expiresAt))) {
      return res.status(400).json({ message: "Token expired" });
    }

    const user = await User.findByPk(record.userId);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    user.password = password;
    await user.save();

    record.used = true;
    await record.save();

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /send-verification-email
// ===============================
export const sendVerificationEmail = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isEmailVerified) {
      return res.json({ message: "Email already verified" });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = dayjs().add(24, "hour").toDate();

    await EmailVerificationToken.create({
      userId: user.id,
      token,
      expiresAt,
      used: false,
    });

    await sendEmailVerification(user.email, token);

    res.json({ message: "Verification email sent" });
  } catch (err) {
    console.error("Send verification email error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// POST /verify-email
// ===============================
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.body;

    const record = await EmailVerificationToken.findOne({ where: { token } });

    if (!record || record.used) {
      return res.status(400).json({ message: "Invalid or used token" });
    }

    if (dayjs().isAfter(dayjs(record.expiresAt))) {
      return res.status(400).json({ message: "Token expired" });
    }

    const user = await User.findByPk(record.userId);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    user.isEmailVerified = true;
    await user.save();

    record.used = true;
    await record.save();

    res.json({ message: "Email verified successfully" });
  } catch (err) {
    console.error("Verify email error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
