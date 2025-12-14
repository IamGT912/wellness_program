const express = require("express");
const app = express();

app.use(express.json());

app.use("/users", require("./routes/userRoutes"));
app.use("/challenges", require("./routes/challengeRoutes"));

module.exports = app;
