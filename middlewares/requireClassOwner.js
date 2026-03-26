module.exports = (req, res, next) => {
  // req.user מגיע מ-requireAuth
  // req.doc מגיע מ-checkExists(Class)
  const currentUser = req.user;
  const gymClass = req.doc;

  // אם זה לא trainer, זה אמור להיחסם כבר ב-requireRole, אבל נשאיר בטיחות
  if (!currentUser || currentUser.role !== "trainer") {
    const err = new Error("Forbidden - insufficient permissions");
    err.statusCode = 403;
    return next(err);
  }

  // רק מי שיצר/משויך לשיעור יכול לשנות
  if (String(gymClass.trainer) !== String(currentUser._id)) {
    const err = new Error("Forbidden - you can only modify your own classes");
    err.statusCode = 403;
    return next(err);
  }

  next();
};