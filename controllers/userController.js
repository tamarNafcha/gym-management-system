
const User = require("../models/userModel");

exports.getAllTrainers = async (req, res, next) => {
  try {
    const trainers = await User.find({ role: "trainer" })
    .select("fullName email role");
    
    res.render("users/list", {users: trainers, title: "All Trainers"});
  } catch (err) {
    next(err);
  }
};

exports.getAllMembers = async (req, res, next) => {
  try {
    const members = await User.find({ role: "member" })
    .select("fullName email role");
    
    res.render("users/list", { users: members, title: "All Members" });
  } catch (err) {
    next(err);
  }
};

exports.getTrainerById = async (req, res, next) => {
  try {
    const trainer = await User.findOne({
      _id: req.params.id,
      role: "trainer"
    }).select("fullName email role");

    if (!trainer) {
      const err = new Error("Trainer not found");
      err.statusCode = 404;
      return next(err);
    }

    res.render("users/details", { user: trainer });
  } catch (err) {
    next(err);
  }
};

exports.getMemberById = async (req, res, next) => {
  try {
    const member = await User.findOne({
      _id: req.params.id,
      role: "member"
    }).select("fullName email role");

    if (!member) {
      const err = new Error("Member not found");
      err.statusCode = 404;
      return next(err);
    }

    res.render("users/details", { user: member });
  } catch (err) {
    next(err);
  }
};

exports.showEditUserForm = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select("fullName email role");

    res.render("users/edit", { user });
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.user._id,              
      {
        fullName: req.body.fullName,
        email: req.body.email
      },
      { new: true, runValidators: true }
    ).select("fullName email role");

    res.redirect(`/users/${updated.role}s/${updated._id}`);
  } catch (err) {
    next(err);
  }
};