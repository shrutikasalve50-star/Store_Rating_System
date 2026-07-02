const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authroutes"));
app.use("/api/admin", require("./routes/adminroutes"));
app.use("/api/user", require("./routes/userroutes"));
app.use("/api/owner", require("./routes/ownerroutes"));
app.use(express.urlencoded({ extended: true }));

module.exports = app;