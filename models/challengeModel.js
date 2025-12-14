const db = require("../config/db");

exports.createChallenge = (data, callback) => {
  const sql =
    "INSERT INTO WellnessChallenge (creator_id, description, points) VALUES (?,?,?)";
  db.query(sql, [data.user_id, data.description, data.points], callback);
};

exports.getAllChallenges = (callback) => {
  db.query("SELECT * FROM WellnessChallenge", callback);
};

exports.deleteChallenge = (id, callback) => {
  db.query("DELETE FROM UserCompletion WHERE challenge_id=?", [id], () => {
    db.query(
      "DELETE FROM WellnessChallenge WHERE challenge_id=?",
      [id],
      callback
    );
  });
};

exports.updateChallenge = (id, data, callback) => {
  const sql =
    "UPDATE WellnessChallenge SET description=?, points=? WHERE challenge_id=?";
  db.query(sql, [data.description, data.points, id], callback);
};
