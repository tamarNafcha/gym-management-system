const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

module.exports = async (req, res, next) => {
  try {
    res.locals.currentUser = null;

    const token = req.cookies?.token;
    if (!token) return next();

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(payload.userId).select("fullName email role");
    if (!user) return next();

    res.locals.currentUser = user;
    return next();
  } catch (e) {
    // If token is invalid/expired - just ignore for UI
    res.locals.currentUser = null;
    return next();
  }
};