const Challenge = require("../models/challengeModel");
const User = require("../models/userModel");
const db = require("../config/db");

exports.createChallenge = (req, res) => {
  const { description, user_id, points } = req.body;

  // 1. Validate request body
  if (!description || !user_id || !points) {
    return res.status(400).json({
      error: "description, user_id and points are required",
    });
  }

  // 2. Check if creator (user) exists
  User.getUserById(user_id, (err, rows) => {
    if (err) return res.status(500).json(err);

    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    // 3. Create challenge
    Challenge.createChallenge(
      { description, user_id, points },
      (err, result) => {
        if (err) return res.status(500).json(err);

        // 4. Respond in exact required format
        res.status(201).json({
          challenge_id: result.insertId,
          description: description,
          creator_id: user_id,
          points: points,
        });
      }
    );
  });
};
exports.getChallenges = (req, res) => {
  Challenge.getAllChallenges((err, rows) => {
    res.json(rows);
  });
};

exports.deleteChallenge = (req, res) => {
  Challenge.deleteChallenge(req.params.id, () => {
    res.status(204).send();
  });
};

exports.updateChallenge = (req, res) => {
  const challengeId = req.params.id;
  const { user_id, description, points } = req.body;

  // 1. Validate request body
  if (!user_id || !description || !points) {
    return res.status(400).json({
      error: "user_id, description and points are required",
    });
  }

  // 2. Check if challenge exists
  const findChallengeSQL =
    "SELECT * FROM WellnessChallenge WHERE challenge_id = ?";

  db.query(findChallengeSQL, [challengeId], (err, rows) => {
    if (err) return res.status(500).json(err);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Challenge not found" });
    }

    const challenge = rows[0];

    // 3. Ownership check
    if (challenge.creator_id !== user_id) {
      return res.status(403).json({
        error: "Forbidden: not the challenge owner",
      });
    }

    // 4. Update challenge
    Challenge.updateChallenge(challengeId, { description, points }, (err) => {
      if (err) return res.status(500).json(err);

      // 5. Response must match specification
      res.status(200).json({
        challenge_id: challenge.challenge_id,
        description: description,
        creator_id: challenge.creator_id,
        points: points,
      });
    });
  });
};
