const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");
const v = require("../middleware/validate");

router.post("/", v.checkUsername, c.createUser);
router.get("/", c.getUsers);
router.get("/:id", c.getUser);
router.put("/:id", c.updateUser);

module.exports = router;
