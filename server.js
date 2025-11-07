const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

let players = {};

io.on("connection", (socket) => {
  console.log("A player connected:", socket.id);

  socket.on("joinGame", (data) => {
    players[socket.id] = {
      id: socket.id,
      name: data.name,
      color: data.color,
      x: Math.random() * 700 + 50,
      y: Math.random() * 400 + 50
    };
    socket.emit("setMyPlayer", players[socket.id]);
    io.emit("updatePlayers", players);
  });

  socket.on("move", (data) => {
    if (players[socket.id]) {
      players[socket.id].x = data.x;
      players[socket.id].y = data.y;
      io.emit("updatePlayers", players);
    }
  });

  socket.on("disconnect", () => {
    delete players[socket.id];
    io.emit("updatePlayers", players);
  });
});

http.listen(PORT, () => console.log(`Server running on port ${PORT}`));
