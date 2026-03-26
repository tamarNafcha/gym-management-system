const mongoose = require("mongoose");

module.exports = (req, res, next) => {
  if (!req.user) {
    const err = new Error("Unauthorized");
    err.statusCode = 401;
    return next(err);
  }

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error("Invalid ID format");
    err.statusCode = 400;
    return next(err);
  }

  if (String(req.user._id) !== String(req.params.id)) {
    const err = new Error("Forbidden - you can edit only your own profile");
    err.statusCode = 403;
    return next(err);
  }

  next();
};