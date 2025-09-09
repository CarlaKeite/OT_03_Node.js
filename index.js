const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Servidor NodeJS no ar! 🚀");
  res.end();
});

server.listen(8081, () => {
  console.log("Servidor rodando em http://localhost:8081");
});
