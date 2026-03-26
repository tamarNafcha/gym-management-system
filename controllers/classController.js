
const Class = require("../models/classModel");
const User = require("../models/userModel");

exports.getAllClasses = async (req, res, next) => {
  try {
   //במקום להחזיר רק trainerId, תביא גם את fullName של המאמן. populate פה אומר: 
    const classes = await Class.find().populate("trainer", "fullName").sort({ startDateTime: 1 }); //ממיין שיעורים לפי תאריך/שעה מהכי קרוב/מוקדם להכי מאוחר.
    res.render("classes/index", { classes });
  } catch (err) {
    next(err);
  }
};

exports.getTodayClasses = async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const classes = await Class.find({
      startDateTime: { $gte: start, $lte: end }
    }).populate("trainer", "fullName").sort({ startDateTime: 1 });
        
    res.render("classes/today", { classes });
    } catch (err) {
    next(err);
  }
};

exports.getClassById= async(req, res, next) => {
  try {
    const gymClass= await Class.findById(req.params.id)
    .populate("trainer", "fullName");
                                 
    res.render("classes/details", { gymClass });
    } catch (err) {
    next(err);
  }
};

exports.getClassesByTrainer = async (req, res, next) => {
  try {
    const classes = await Class.find({ trainer: req.params.trainerId })
      .populate("trainer", "fullName")
      .sort({ startDateTime: 1 });

    res.render("classes/byTrainer", { classes });
  } catch (err) {
    next(err);
  }
};

exports.showCreateForm = async (req, res, next) => {
  try {
    const trainers = await User.find({ role: "trainer" }).select("fullName");
    res.render("classes/new", { trainers });
  } catch (err) {
    next(err);
  }
};

exports.createClass = async (req, res, next) => {
  try {
    await Class.create({
      title: req.body.title,
      category: req.body.category,
      trainer: req.body.trainer,
      startDateTime: req.body.startDateTime,
      durationMinutes: Number(req.body.durationMinutes),
      location: req.body.location,
      notes: req.body.notes,
    });
res.redirect("/classes");
  } catch (err) {
    next(err);
  }
};

exports.showEditForm = async (req, res, next) => {
  try {
    const gymClass = await Class.findById(req.params.id).populate("trainer", "fullName");
    const trainers = await User.find({ role: "trainer" }).select("fullName");

    res.render("classes/edit", { gymClass, trainers });
  } catch (err) {
    next(err);
  }
};

exports.updateClass = async (req, res, next) => {
  try {
    const updated = await Class.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        category: req.body.category,
        trainer: req.body.trainer,
        startDateTime: req.body.startDateTime,
        durationMinutes: Number(req.body.durationMinutes),
        location: req.body.location,
        notes: req.body.notes,
      },
      { new: true, runValidators: true }
    );

    res.redirect(`/classes/${updated._id}`);
  } catch (err) {
    next(err);
  }
};

exports.deleteClass = async (req, res, next) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.redirect("/classes");
  } catch (err) {
    next(err);
  }
};


