
const express = require("express");
const router = express.Router();

const classController = require("../controllers/classController");
const Class = require("../models/classModel");
const checkExists = require("../middlewares/checkExists");
const requireAuth = require("../middlewares/requireAuth");
const requireRole = require("../middlewares/requireRole");
const requireClassOwner = require("../middlewares/requireClassOwner");

router.get("/today", classController.getTodayClasses);
router.get("/trainer/:trainerId", classController.getClassesByTrainer);

router.get("/new" ,requireAuth, requireRole("trainer"), classController.showCreateForm);
router.post("/" ,requireAuth, requireRole("trainer"), classController.createClass);

router.get("/:id/edit", requireAuth, requireRole("trainer"), checkExists(Class),requireClassOwner, classController.showEditForm);
router.put("/:id", requireAuth, requireRole("trainer"), checkExists(Class),requireClassOwner, classController.updateClass);
router.delete("/:id", requireAuth, requireRole("trainer"), checkExists(Class), requireClassOwner, classController.deleteClass);

router.get("/:id", checkExists(Class), classController.getClassById);
router.get("/", classController.getAllClasses);

module.exports= router;