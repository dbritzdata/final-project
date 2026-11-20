const express = require("express");
const chalk = require("chalk");
const debug = require("debug")("app");
const morgan = require("morgan");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(morgan("tiny"));
app.use(express.static(path.join(__dirname, "/public/")));

app.listen("4000", () => {
console.log("listening on port 4000");
});