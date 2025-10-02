const fs = require("fs");

function readFileAsync() {
  fs.readFile("./data/names.txt", "utf8", (error, data) => {
    if (error) {
      console.log(error);
    } else {
      console.log(data);
    }
  });
}

function readFileSync() {
  try {
    const data = fs.readFileSync("./data/names.txt", "utf8");
    console.log(data);
  } catch (e) {
    console.log(e.message);
  }
}

function writeFileSync() {
  try {
    fs.writeFileSync("./data/write.txt", "Hello world");
  } catch (e) {
    console.log(e.message);
  }
}

function writeFileAsync() {
  fs.writeFile("./data/write.txt", "Hello beautiful world", (error) => {
    if (error) console.log("Error writing into file.");
  });
}

function appendFileSync() {
  fs.appendFileSync("./data/write.txt", "\nJames forge");
}

appendFileSync();
console.log("EOL");
