const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  let path = "./htdocs/";
  switch (req.url) {
    case "/about":
      res.statusCode = 200;
      path += "about.html";
      break;
    case "/":
      res.statusCode = 200;
      path += "index.html";
      break;
    case "/home":
      res.statusCode = 301;
      res.setHeader("Location", "/");
      res.end();
      return;
    default:
      res.statusCode = 404;
      path += "404.html";
      break;
  }
  const html = fs.readFileSync(path, "utf8");
  res.write(html);
  res.end();
});

server.listen(3000, "localhost", () => {
  console.log("Server is running!");
});
