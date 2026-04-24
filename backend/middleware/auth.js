export default function auth(req, res, next) {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // TODO: تحقق من التوكن هنا
    next();
  } catch (err) {
    next(err);
  }
}
