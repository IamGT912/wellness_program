const express = require("express");
const router = express.Router();
const c = require("../controllers/challengeController");
const cc = require("../controllers/completionController");

router.post("/", c.createChallenge);
router.get("/", c.getChallenges);
router.put("/:id", c.updateChallenge);
router.delete("/:id", c.deleteChallenge);
router.post("/:id", cc.completeChallenge);
router.get("/:id", cc.getCompletions);

module.exports = router;
