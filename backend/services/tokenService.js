import jwt from "jsonwebtoken";
import Session from "../models/Session.js";
import dayjs from "dayjs";

const ACCESS_TOKEN_EXPIRES = "15m";   // الأفضل
const REFRESH_TOKEN_EXPIRES_DAYS = 7; // الأفضل

export function generateAccessToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRES }
  );
}

export function generateRefreshToken() {
  return jwt.sign(
    { rand: Math.random().toString(36).substring(2) },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: `${REFRESH_TOKEN_EXPIRES_DAYS}d` }
  );
}

export async function createSession(userId, refreshToken, userAgent, ip) {
  return await Session.create({
    userId,
    refreshToken,
    userAgent,
    ip,
    expiresAt: dayjs().add(REFRESH_TOKEN_EXPIRES_DAYS, "day").toDate(),
    isValid: true,
  });
}

export async function invalidateSession(refreshToken) {
  await Session.update(
    { isValid: false },
    { where: { refreshToken } }
  );
}

export async function invalidateAllSessions(userId) {
  await Session.update(
    { isValid: false },
    { where: { userId } }
  );
}

export async function verifyRefreshToken(refreshToken) {
  const session = await Session.findOne({
    where: { refreshToken, isValid: true },
  });

  if (!session) return null;

  try {
    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    return session;
  } catch (err) {
    return null;
  }
}
