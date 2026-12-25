const cookieParser = require("cookie-parser");
const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.use(cookieParser());

app.get("/", (req, res) => {
    let token = jwt.sign({ email: "aditya@example.com" }, "secretkey")
    res.cookie("token", token)
    res.send("done")
});
app.get("/read", (req, res) => {
    let data = jwt.verify(req.cookies.token, "secretkey");
    res.send(data);
});

app.listen(3000);
