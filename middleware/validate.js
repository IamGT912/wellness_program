exports.checkUsername = (req, res, next) => {
  if (!req.body.username) {
    return res.status(400).json({ error: "Username required" });
  }
  next();
};
