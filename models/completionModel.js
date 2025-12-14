const db = require("../config/db");

exports.createCompletion = (data, callback) => {
  const sql =
    "INSERT INTO UserCompletion (challenge_id, user_id, details) VALUES (?,?,?)";
  db.query(sql, [data.challenge_id, data.user_id, data.details], callback);
};

exports.getCompletionsByChallenge = (id, callback) => {
  const sql =
    "SELECT user_id, details FROM UserCompletion WHERE challenge_id=?";
  db.query(sql, [id], callback);
};
