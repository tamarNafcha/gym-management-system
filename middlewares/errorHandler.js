module.exports = (err, req, res, next) => {
  console.error(err);

  // ברירת מחדל
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server error";

  // Mongoose: ID לא תקין (לפעמים)
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  // Mongoose: שגיאות ולידציה (required/min/max וכו')
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map(e => e.message).join(", ");
  }

  // ניסוח הודעות "מעודן" לפי סטטוס (אם לא הגיע message ברור)
  if (statusCode === 401 && (!err.message || err.message.toLowerCase().includes("unauthorized"))) {
    message = "Unauthorized - please login";
  }

  if (statusCode === 403 && (!err.message || err.message.toLowerCase().includes("forbidden"))) {
    message = "Forbidden - insufficient permissions";
  }

  if (statusCode === 404 && (!err.message || err.message.toLowerCase().includes("not found"))) {
    // כאן אפשר להשאיר את ההודעה כפי שהיא (Resource not found / Page not found)
    // אבל דואגים שתהיה קריאה:
    message = err.message || "Not found";
  }

  // מחזיר דף שגיאה אחיד
  res.status(statusCode).render("errors/error", {
    statusCode,
    message,
  });
};