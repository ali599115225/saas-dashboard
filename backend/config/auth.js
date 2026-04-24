module.exports = {
  jwtSecret: process.env.JWT_SECRET || "super-secret-key-change-me",
  jwtExpiresIn: "7d",
  cookieName: "access_token",
};
