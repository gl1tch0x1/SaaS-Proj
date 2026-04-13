export function requireRoles(allowedRoles = []) {
  return async (req, res, next) => {
    const role = req.userRole || req.user?.role;

    if (!role || !allowedRoles.includes(role)) {
      return res.status(403).json({ message: "Insufficient role permissions" });
    }

    req.userRole = role;
    next();
  };
}
