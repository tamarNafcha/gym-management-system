module.exports = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      const err = new Error("Unauthorized");
      err.statusCode = 401;
      return next(err);
    }

    if (req.user.role !== role) {
      const err = new Error("Forbidden - insufficient permissions");
      err.statusCode = 403;
      return next(err);
    }

    next();
  };
};