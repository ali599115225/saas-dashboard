// backend/middleware/checkPermission.js

export function checkPermission(requiredPermission) {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user || !user.permissions) {
        return res.status(403).json({ message: "Access denied" });
      }

      if (!user.permissions.includes(requiredPermission)) {
        return res.status(403).json({ message: "Permission denied" });
      }

      next();
    } catch (err) {
      next(err);
    }
  };
}
