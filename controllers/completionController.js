const Completion = require("../models/completionModel");
const User = require("../models/userModel");
const db = require("../config/db");

exports.completeChallenge = (req, res) => {
  const challengeId = req.params.id;
  const { user_id, details } = req.body;

  // 1. Validate request body
  if (!user_id || !details) {
    return res.status(400).json({
      error: "user_id and details are required",
    });
  }

  // 2. Check if challenge exists
  const challengeSQL = "SELECT * FROM WellnessChallenge WHERE challenge_id = ?";

  db.query(challengeSQL, [challengeId], (err, challengeRows) => {
    if (err) return res.status(500).json(err);

    if (challengeRows.length === 0) {
      return res.status(404).json({ error: "Challenge not found" });
    }

    // 3. Check if user exists
    User.getUserById(user_id, (err, userRows) => {
      if (err) return res.status(500).json(err);

      if (userRows.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }

      // 4. Create completion record
      Completion.createCompletion(
        {
          challenge_id: challengeId,
          user_id,
          details,
        },
        (err, result) => {
          if (err) return res.status(500).json(err);

          const rewardPoints = challengeRows[0].points;

          // 5. Reward points to user
          const rewardSQL =
            "UPDATE User SET points = points + ? WHERE user_id = ?";

          db.query(rewardSQL, [rewardPoints, user_id], () => {
            // 6. Response must match spec
            res.status(201).json({
              complete_id: result.insertId,
              challenge_id: Number(challengeId),
              user_id: user_id,
              details: details,
            });
          });
        }
      );
    });
  });
};

exports.getCompletions = (req, res) => {
  const challengeId = req.params.id;

  const sql =
    "SELECT user_id, details FROM UserCompletion WHERE challenge_id = ?";

  db.query(sql, [challengeId], (err, rows) => {
    if (err) return res.status(500).json(err);

    if (rows.length === 0) {
      return res.status(404).json({
        error: "No users have attempted this challenge",
      });
    }

    res.status(200).json(rows);
  });
};
