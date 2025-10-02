const path = require("path");
const fs = require("fs");

const fileName = path.join(__dirname, "data", "data.txt");
fs.copyFileSync(fileName, path.join(path.dirname(fileName), "data2.txt"));
