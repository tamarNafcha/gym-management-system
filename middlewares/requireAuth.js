const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

module.exports = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      const err = new Error("Unauthorized - please login");
      err.statusCode = 401;
      return next(err);
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // מביאים את המשתמש כדי לדעת role (וגם לוודא שהוא עדיין קיים)
    const user = await User.findById(payload.userId).select("fullName email role");
    if (!user) {
      const err = new Error("Unauthorized - user not found");
      err.statusCode = 401;
      return next(err);
    }

    req.user = user; // נוח מאוד בהמשך
    next();
  } catch (err) {
    err.statusCode = 401;
    next(err);
  }
};