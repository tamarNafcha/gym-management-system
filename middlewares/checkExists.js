
const mongoose = require("mongoose");

function checkExists(Model, paramName = "id", attachAs = "doc") {
  return async (req, res, next) => {
    try {
      const id = req.params[paramName];

      if (!mongoose.Types.ObjectId.isValid(id)) {
        const err = new Error("Invalid ID format");
        err.statusCode = 400;
        return next(err);
      }

      const doc = await Model.findById(id);
      if (!doc) {
        const err = new Error("Resource not found");
        err.statusCode = 404;
        return next(err);
      }

      req[attachAs] = doc;   //אני שומרת על אובייקט הבקשה את הרשומה שמצאתי במסד הנתונים. כדי שה-controller הבא לא יצטרך לחפש שוב במסד הנתונים
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = checkExists;