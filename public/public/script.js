const socket = io();
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let players = {};

socket.on("updatePlayers", (serverPlayers) => {
  players = serverPlayers;
});

document.addEventListener("keydown", (e) => {
  const me = players[socket.id];
  if (!me) return;

  if (e.key === "ArrowUp") me.y -= 10;
  if (e.key === "ArrowDown") me.y += 10;
  if (e.key === "ArrowLeft") me.x -= 10;
  if (e.key === "ArrowRight") me.x += 10;

  socket.emit("move", { x: me.x, y: me.y });
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let id in players) {
    const p = players[id];
    ctx.fillStyle = id === socket.id ? "red" : "blue";
    ctx.fillRect(p.x, p.y, 30, 30);
  }
  requestAnimationFrame(draw);
}
draw();
