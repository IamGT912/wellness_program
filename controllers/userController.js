const User = require("../models/userModel");

exports.createUser = (req, res) => {
  User.createUser(req.body.username, (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "Username exists" });
      }
      return res.status(500).json(err);
    }
    res.status(201).json({
      user_id: result.insertId,
      username: req.body.username,
      points: 0,
    });
  });
};

exports.getUsers = (req, res) => {
  User.getAllUsers((err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.getUser = (req, res) => {
  User.getUserById(req.params.id, (err, rows) => {
    if (!rows.length) return res.status(404).json({ error: "User not found" });
    res.json(rows[0]);
  });
};

exports.updateUser = (req, res) => {
  const userId = req.params.id;
  const { username, points } = req.body;

  // First, check if user exists
  User.getUserById(userId, (err, rows) => {
    if (err) return res.status(500).json(err);

    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    // Then update user
    User.updateUser(userId, username, points, (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({ error: "Username exists" });
        }
        return res.status(500).json(err);
      }

      // Respond in required format
      res.status(200).json({
        user_id: Number(userId),
        username: username,
        points: points,
      });
    });
  });
};
