const http = require('http')
const fs =  require("fs")
const PORT = 5000;
const myServer = http.createServer((req ,res) => {
  console.log("New Request");

  fs.readFile("index.html", (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("404 Not Found");
    }

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
});


myServer.listen(PORT,()=> console.log("Server Start in localhost:5000"))