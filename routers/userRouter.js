
const express=require("express");
const router=express.Router();

const userController = require("../controllers/userController");
const User=require("../models/userModel");
const checkExists = require("../middlewares/checkExists");

const requireAuth = require("../middlewares/requireAuth");
const requireSelf = require("../middlewares/requireSelf");
const requireRole = require("../middlewares/requireRole");

router.get("/trainers", userController.getAllTrainers);
router.get("/members", requireAuth, requireRole("trainer"), userController.getAllMembers);

router.get("/trainers/:id",checkExists(User), userController.getTrainerById);
router.get("/members/:id",requireAuth, requireRole("trainer"),checkExists(User), userController.getMemberById);

router.get("/:id/edit", requireAuth, requireSelf, checkExists(User), userController.showEditUserForm);
router.put("/:id", requireAuth, requireSelf, checkExists(User), userController.updateUser);
module.exports = router;
