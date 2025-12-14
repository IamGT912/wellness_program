const db = require("../config/db");

exports.createUser = (username, callback) => {
  const sql = "INSERT INTO User (username) VALUES (?)";
  db.query(sql, [username], callback);
};

exports.getAllUsers = (callback) => {
  db.query("SELECT * FROM User", callback);
};

exports.getUserById = (id, callback) => {
  db.query("SELECT * FROM User WHERE user_id = ?", [id], callback);
};

exports.updateUser = (id, username, points, callback) => {
  const sql = "UPDATE User SET username=?, points=? WHERE user_id=?";
  db.query(sql, [username, points, id], callback);
};
