const express = require("express");

const app = express();
app.set("view engine", "ejs");
app.set("views", "views");

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/home", (req, res) => {
  res.redirect("/");
});

app.get("/about", (req, res) => {
  res.sendFile("./htdocs/about.html", { root: __dirname });
});

app.use((req, res) => {
  res.sendFile("./htdocs/404.html", { root: __dirname });
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
  console.log("http://localhost:3000");
});
